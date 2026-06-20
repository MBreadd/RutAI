"""Recuperación de documentos ya subidos (texto extraído)."""
import re
from pathlib import Path

from fastapi import APIRouter, HTTPException, status

from app.config import get_settings

router = APIRouter(prefix="/api/documents", tags=["documents"])
settings = get_settings()

HEX_ID = re.compile(r"^[0-9a-f]{32}$")  # uuid4().hex → evita path traversal


def _safe_path(doc_id: str, ext: str) -> Path:
    if not HEX_ID.match(doc_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido.")
    return settings.upload_dir / f"{doc_id}{ext}"


@router.get("/{doc_id}/text")
def get_document_text(doc_id: str):
    txt_path = _safe_path(doc_id, ".txt")
    if not txt_path.exists():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No hay texto extraído para ese documento.",
        )
    return {"id": doc_id, "text": txt_path.read_text(encoding="utf-8")}
