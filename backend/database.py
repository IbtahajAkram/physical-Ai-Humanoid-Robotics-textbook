import os
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, Boolean, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from datetime import datetime
from typing import Optional

# Database URL from environment variable (Neon Postgres)
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/physical_ai_textbook")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    background = Column(JSON)  # Store user background info

class Chapter(Base):
    __tablename__ = "chapters"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(Text)
    position = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    created_by = Column(Integer)  # User ID

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    message = Column(Text)
    response = Column(Text)
    chapter = Column(String, nullable=True)
    highlighted_text = Column(Text, nullable=True)
    model_used = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

def get_db():
    """Dependency to get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    """Initialize database tables"""
    Base.metadata.create_all(bind=engine)

# Qdrant client for vector search
from qdrant_client import QdrantClient

qdrant_client = QdrantClient(
    url=os.getenv("QDRANT_URL", "http://localhost:6333"),
    api_key=os.getenv("QDRANT_API_KEY")
)

def init_qdrant():
    """Initialize Qdrant collections"""
    try:
        # Create collection for textbook content
        qdrant_client.create_collection(
            collection_name="textbook_content",
            vectors_config={
                "size": 1536,  # OpenAI embedding dimension
                "distance": "Cosine"
            }
        )
        print("Qdrant collection initialized")
    except Exception as e:
        print(f"Qdrant initialization error: {e}")

# Initialize Qdrant on import
init_qdrant()
