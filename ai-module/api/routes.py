from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()


class ChatMessage(BaseModel):
    role: str   # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    language: str = "en"
    history: Optional[List[ChatMessage]] = []


class ChatResponse(BaseModel):
    reply: str
    language: str
    sources: Optional[List[str]] = []


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Chat endpoint — receives a user message and returns an AI response.

    Full RAG pipeline implementation added in AI Assistant module phase.
    Currently returns a placeholder response.
    """
    # TODO: implement RAG pipeline
    # 1. Detect language
    # 2. Translate to English
    # 3. Generate embedding
    # 4. Search ChromaDB
    # 5. Build prompt
    # 6. Call Ollama
    # 7. Translate response back
    # 8. Return response

    return ChatResponse(
        reply="AI Assistant is ready. Full implementation coming in Phase 5.",
        language=request.language,
        sources=[],
    )
