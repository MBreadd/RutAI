"""Endpoint de auditoría: corre el flujo multi-agente sobre un documento."""
import re

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel

from app.config import get_settings
from app.services import audit

router = APIRouter(prefix="/api", tags=["audit"])
settings = get_settings()

HEX_ID = re.compile(r"^[0-9a-f]{32}$")


class AuditRequest(BaseModel):
    document_id: str | None = None
    text: str | None = None  # alternativa para probar sin subir un PDF


@router.post("/audit")
def audit_document(req: AuditRequest):
    # El texto directo (modo prueba) tiene prioridad
    if req.text:
        text = req.text
    elif req.document_id:
        if not HEX_ID.match(req.document_id):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="document_id inválido.")
        txt_path = settings.upload_dir / f"{req.document_id}.txt"
        if not txt_path.exists():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No hay texto extraído para ese documento. Súbelo primero por /api/upload.",
            )
        text = txt_path.read_text(encoding="utf-8")
    else:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Envía 'document_id' o 'text'.")

    try:
        return audit.run_audit(text)
    except RuntimeError as e:  # falta API key u otra config
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(e))
