import os
import openai
from google import generativeai as genai
from qdrant_client import QdrantClient
from qdrant_client.http import models
import numpy as np
from typing import List, Dict, Any, Optional
from database import qdrant_client

# Initialize API clients
openai.api_key = os.getenv("OPENAI_API_KEY")
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

class RAGChatbot:
    def __init__(self):
        self.collection_name = "textbook_content"
        self.embedding_model = "text-embedding-ada-002"  # OpenAI embedding

    async def generate_embedding(self, text: str) -> List[float]:
        """Generate embeddings for text using OpenAI"""
        try:
            response = await openai.Embedding.acreate(
                input=text,
                model=self.embedding_model
            )
            return response['data'][0]['embedding']
        except Exception as e:
            print(f"Embedding generation error: {e}")
            return []

    async def search_similar_content(self, query: str, chapter: Optional[str] = None, limit: int = 5) -> List[Dict[str, Any]]:
        """Search for similar content in the textbook using vector similarity"""
        try:
            # Generate embedding for query
            query_embedding = await self.generate_embedding(query)
            if not query_embedding:
                return []

            # Build search filter if chapter is specified
            search_filter = None
            if chapter:
                search_filter = models.Filter(
                    must=[
                        models.FieldCondition(
                            key="chapter",
                            match=models.MatchValue(value=chapter)
                        )
                    ]
                )

            # Search in Qdrant
            search_result = qdrant_client.search(
                collection_name=self.collection_name,
                query_vector=query_embedding,
                limit=limit,
                query_filter=search_filter
            )

            results = []
            for hit in search_result:
                results.append({
                    "content": hit.payload.get("content", ""),
                    "chapter": hit.payload.get("chapter", ""),
                    "section": hit.payload.get("section", ""),
                    "score": hit.score
                })

            return results
        except Exception as e:
            print(f"Vector search error: {e}")
            return []

    async def generate_response(self, query: str, context: List[Dict[str, Any]], model: str = "gpt-4-turbo") -> str:
        """Generate response using the specified model"""
        try:
            # Prepare context from similar content
            context_text = "\n\n".join([
                f"Chapter: {item['chapter']}\nSection: {item['section']}\nContent: {item['content']}"
                for item in context
            ])

            system_prompt = """You are an AI assistant for a Physical AI & Humanoid Robotics textbook.
            Answer questions based only on the provided textbook content. If the question cannot be answered
            from the given context, say so politely. Be helpful, accurate, and provide explanations with examples
            when appropriate."""

            user_prompt = f"""
Context from textbook:
{context_text}

Question: {query}

Please provide a helpful answer based on the textbook content above.
"""

            if model == "gpt-4-turbo":
                response = await openai.ChatCompletion.acreate(
                    model="gpt-4-turbo-preview",
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt}
                    ],
                    max_tokens=1000,
                    temperature=0.7
                )
                return response.choices[0].message.content.strip()

            elif model == "claude-3-opus":
                # Claude integration would go here
                # For now, fallback to GPT
                return await self.generate_response(query, context, "gpt-4-turbo")

            elif model == "gemini-1.5-pro":
                model_instance = genai.GenerativeModel('gemini-1.5-pro')
                response = await model_instance.generate_content_async(user_prompt)
                return response.text.strip()

            else:
                raise ValueError(f"Unsupported model: {model}")

        except Exception as e:
            print(f"Response generation error: {e}")
            return "I'm sorry, I encountered an error while generating a response. Please try again."

    async def chat(self, message: str, chapter: Optional[str] = None, highlighted_text: Optional[str] = None, model: str = "gpt-4-turbo") -> str:
        """Main chat function that combines search and response generation"""
        try:
            # If highlighted text is provided, prioritize it
            search_query = highlighted_text if highlighted_text else message

            # Search for relevant content
            similar_content = await self.search_similar_content(search_query, chapter)

            if not similar_content:
                return "I couldn't find relevant information in the textbook for your question. Could you please rephrase or ask about a different topic?"

            # Generate response
            response = await self.generate_response(message, similar_content, model)

            return response

        except Exception as e:
            print(f"Chat error: {e}")
            return "I'm sorry, I encountered an error while processing your question. Please try again."

    async def add_content_to_index(self, content: str, chapter: str, section: str, metadata: Optional[Dict[str, Any]] = None):
        """Add new content to the vector index"""
        try:
            # Generate embedding
            embedding = await self.generate_embedding(content)
            if not embedding:
                return False

            # Prepare payload
            payload = {
                "content": content,
                "chapter": chapter,
                "section": section,
                **(metadata or {})
            }

            # Add to Qdrant
            qdrant_client.upsert(
                collection_name=self.collection_name,
                points=[
                    models.PointStruct(
                        id=np.random.randint(1, 1000000),  # Simple ID generation
                        vector=embedding,
                        payload=payload
                    )
                ]
            )

            return True
        except Exception as e:
            print(f"Content indexing error: {e}")
            return False

# Initialize chatbot instance
rag_chatbot = RAGChatbot()
