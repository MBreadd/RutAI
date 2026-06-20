"""Endpoint stateless: sube un PDF y lo audita en UNA sola request (sin disco).

Pensado para serverless (Vercel): extrae el texto en memoria y corre el pipeline
multi-agente, sin depender del sistema de archivos entre requests.
"""
from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.config import get_settings
from app.services import audit
from app.services.pdf import extract_text_from_bytes

router = APIRouter(prefix="/api", tags=["analyze"])
settings = get_settings()

PDF_MAGIC = b"%PDF-"


@router.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    name = (file.filename or "").lower()
    if not name.endswith(".pdf"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Solo se aceptan archivos PDF.")

    data = await file.read()
    await file.close()

    if not data:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El archivo está vacío.")
    if len(data) > settings.max_upload_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Archivo demasiado grande (máx {settings.max_upload_mb} MB).",
        )
    if not data.startswith(PDF_MAGIC):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El archivo no es un PDF válido (cabecera incorrecta).")

    try:
        doc = extract_text_from_bytes(data)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

    try:
        result = audit.run_audit(doc.text)
    except RuntimeError as e:  # falta API key u otra config
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(e))

    result["_documento"] = {
        "filename": file.filename,
        "num_pages": doc.num_pages,
        "char_count": doc.char_count,
        "likely_scanned": doc.likely_scanned,
        "warning": (
            "El PDF parece escaneado (sin capa de texto); necesitará OCR para auditarlo."
            if doc.likely_scanned
            else None
        ),
    }
    return result
