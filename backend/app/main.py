"""Punto de entrada de la API de RutAI."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import analyze, audit, documents, upload

settings = get_settings()

app = FastAPI(title="RutAI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router)
app.include_router(documents.router)
app.include_router(audit.router)
app.include_router(analyze.router)


@app.get("/health", tags=["health"])
def health():
    return {"status": "ok"}
