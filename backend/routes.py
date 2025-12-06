from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import jwt
import bcrypt

from database import get_db, User, Chapter, ChatMessage
from rag_chatbot import rag_chatbot
from translation import translation_service
from auth import SECRET_KEY, ALGORITHM, create_access_token, verify_token

router = APIRouter()
security = HTTPBearer()

# Pydantic models
class UserCreate(BaseModel):
    email: str
    password: str
    background: Optional[Dict[str, Any]] = None

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class ChapterCreate(BaseModel):
    title: str
    content: str
    position: int

class ChapterUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    position: Optional[int] = None

class ChatRequest(BaseModel):
    message: str
    chapter: Optional[str] = None
    highlighted_text: Optional[str] = None
    model: str = "gemini-1.5-pro"

class TranslateRequest(BaseModel):
    text: str
    target_language: str = "ur"

# Authentication routes
@router.post("/signup", response_model=Token)
async def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    """User signup with background information"""
    # Check if user already exists
    db_user = db.query(User).filter(User.email == user_data.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Hash password
    hashed_password = bcrypt.hashpw(user_data.password.encode('utf-8'), bcrypt.gensalt())

    # Create new user
    db_user = User(
        email=user_data.email,
        hashed_password=hashed_password.decode('utf-8'),
        background=user_data.background
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    # Create access token
    access_token = create_access_token(data={"sub": user_data.email})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/signin", response_model=Token)
async def signin(user_data: UserLogin, db: Session = Depends(get_db)):
    """User signin"""
    # Find user
    db_user = db.query(User).filter(User.email == user_data.email).first()
    if not db_user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")

    # Verify password
    if not bcrypt.checkpw(user_data.password.encode('utf-8'), db_user.hashed_password.encode('utf-8')):
        raise HTTPException(status_code=400, detail="Incorrect email or password")

    # Create access token
    access_token = create_access_token(data={"sub": user_data.email})
    return {"access_token": access_token, "token_type": "bearer"}

# Chapter management routes
@router.get("/chapters")
async def get_chapters(db: Session = Depends(get_db)):
    """Get all chapters"""
    chapters = db.query(Chapter).order_by(Chapter.position).all()
    return chapters

@router.get("/chapters/{chapter_id}")
async def get_chapter(chapter_id: int, db: Session = Depends(get_db)):
    """Get a specific chapter"""
    chapter = db.query(Chapter).filter(Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return chapter

@router.post("/chapters")
async def create_chapter(
    chapter_data: ChapterCreate,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    """Create a new chapter (admin only)"""
    # Verify token and get user
    token_data = verify_token(credentials.credentials)
    user = db.query(User).filter(User.email == token_data.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid token")

    # Create chapter
    db_chapter = Chapter(
        title=chapter_data.title,
        content=chapter_data.content,
        position=chapter_data.position,
        created_by=user.id
    )
    db.add(db_chapter)
    db.commit()
    db.refresh(db_chapter)

    # Add to vector index for RAG
    await rag_chatbot.add_content_to_index(
        content=chapter_data.content,
        chapter=chapter_data.title,
        section="main_content"
    )

    return db_chapter

@router.put("/chapters/{chapter_id}")
async def update_chapter(
    chapter_id: int,
    chapter_data: ChapterUpdate,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    """Update a chapter (admin only)"""
    # Verify token
    token_data = verify_token(credentials.credentials)
    user = db.query(User).filter(User.email == token_data.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid token")

    # Find and update chapter
    chapter = db.query(Chapter).filter(Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")

    update_data = chapter_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(chapter, field, value)

    db.commit()
    db.refresh(chapter)

    # Update vector index
    if 'content' in update_data:
        await rag_chatbot.add_content_to_index(
            content=chapter.content,
            chapter=chapter.title,
            section="main_content"
        )

    return chapter

@router.delete("/chapters/{chapter_id}")
async def delete_chapter(
    chapter_id: int,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    """Delete a chapter (admin only)"""
    # Verify token
    token_data = verify_token(credentials.credentials)
    user = db.query(User).filter(User.email == token_data.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid token")

    # Find and delete chapter
    chapter = db.query(Chapter).filter(Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")

    db.delete(chapter)
    db.commit()

    return {"message": "Chapter deleted successfully"}

# Chatbot route
@router.post("/chat")
async def chat(
    chat_request: ChatRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    """RAG chatbot endpoint"""
    # Verify token
    token_data = verify_token(credentials.credentials)
    user = db.query(User).filter(User.email == token_data.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid token")

    try:
        # Generate response using RAG
        response = await rag_chatbot.chat(
            message=chat_request.message,
            chapter=chat_request.chapter,
            highlighted_text=chat_request.highlighted_text,
            model=chat_request.model
        )

        # Save chat message to database
        chat_message = ChatMessage(
            user_id=user.id,
            message=chat_request.message,
            response=response,
            chapter=chat_request.chapter,
            highlighted_text=chat_request.highlighted_text,
            model_used=chat_request.model
        )
        db.add(chat_message)
        db.commit()

        return {"response": response}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")

# Translation route
@router.post("/translate")
async def translate(translate_request: TranslateRequest):
    """Translation endpoint"""
    try:
        translation = await translation_service.translate_text(
            text=translate_request.text,
            target_language=translate_request.target_language
        )
        return {"translation": translation}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Translation error: {str(e)}")

# User profile route
@router.get("/profile")
async def get_profile(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    """Get user profile"""
    token_data = verify_token(credentials.credentials)
    user = db.query(User).filter(User.email == token_data.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid token")

    return {
        "email": user.email,
        "background": user.background,
        "created_at": user.created_at
    }
