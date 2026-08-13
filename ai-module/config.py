from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # ── Ollama ──────────────────────────────────────────────────
    ollama_url: str = "http://localhost:11434"
    ollama_model: str = "qwen2.5:7b"
    ollama_embed_model: str = "qwen2.5:7b"

    # ── ChromaDB ─────────────────────────────────────────────────
    chroma_path: str = "./chroma_store"
    chroma_collection: str = "voice_of_rights"

    # ── Translation ──────────────────────────────────────────────
    bhashini_api_key: str = ""
    bhashini_user_id: str = ""
    libretranslate_url: str = "http://localhost:5000"

    # ── CORS ─────────────────────────────────────────────────────
    cors_origins: List[str] = ["http://localhost:5173", "http://localhost:5000"]

    # ── RAG ──────────────────────────────────────────────────────
    top_k_results: int = 5
    max_context_length: int = 3000

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
