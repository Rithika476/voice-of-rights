from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router
from config import settings

app = FastAPI(
    title="Voice of Rights — AI Module",
    description="Custom RAG pipeline using Ollama + ChromaDB for multilingual AI assistance.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# ── CORS ─────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Accept-Language"],
)

# ── Routes ───────────────────────────────────────────────────────
app.include_router(router)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "Voice of Rights AI Module",
        "model": settings.ollama_model,
    }
