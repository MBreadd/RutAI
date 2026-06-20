"""Configuración central del backend. Lee las variables desde backend/.env."""
from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# Raíz del backend: app/config.py -> app -> backend/
BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",  # ignora variables del .env que aún no declaramos
    )

    # --- Servidor ---
    port: int = 8000
    cors_origins: list[str] = ["*"]  # en prod: restringir al dominio del front

    # --- Subida de archivos ---
    upload_dir: Path = BASE_DIR / "uploads"
    max_upload_mb: int = 20
    allowed_extensions: set[str] = {".pdf"}

    # --- LLM providers ---
    groq_api_key: str | None = None
    groq_model: str = "llama-3.3-70b-versatile"
    groq_base_url: str = "https://api.groq.com/openai/v1"
    gemini_api_key: str | None = None
    gemini_model: str = "gemini-1.5-flash"
    # Gemini vía capa compatible con OpenAI (no requiere SDK de Google)
    gemini_base_url: str = "https://generativelanguage.googleapis.com/v1beta/openai/"

    @property
    def max_upload_bytes(self) -> int:
        return self.max_upload_mb * 1024 * 1024


@lru_cache
def get_settings() -> Settings:
    return Settings()
