"""Endpoint de subida de archivos. Por ahora solo acepta PDF."""
import uuid
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile, status
from pydantic import BaseModel

from app.config import get_settings
from app.services.pdf import extract_text_from_pdf

router = APIRouter(prefix="/api", tags=["upload"])
settings = get_settings()

PDF_MAGIC = b"%PDF-"          # todo PDF válido empieza con esta cabecera
CHUNK_SIZE = 1024 * 1024       # leemos en bloques de 1 MB para no cargar todo en RAM


class UploadResponse(BaseModel):
    id: str
    filename: str
    stored_as: str
    size_bytes: int
    content_type: str | None = None
    # --- Extracción de texto ---
    num_pages: int | None = None
    char_count: int | None = None
    likely_scanned: bool | None = None
    text_preview: str | None = None
    warning: str | None = None


@router.post("/upload", response_model=UploadResponse, status_code=status.HTTP_201_CREATED)
async def upload_file(file: UploadFile = File(...)) -> UploadResponse:
    # 1) Validar extensión
    original_name = file.filename or "archivo"
    ext = Path(original_name).suffix.lower()
    if ext not in settings.allowed_extensions:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Tipo no permitido ('{ext or 'sin extensión'}'). "
                   f"Permitidos: {sorted(settings.allowed_extensions)}.",
        )

    # 2) Guardar con nombre seguro (UUID) — nunca usamos el nombre del usuario en disco
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    file_id = uuid.uuid4().hex
    dest = settings.upload_dir / f"{file_id}{ext}"

    # 3) Escribir por streaming, validando cabecera real y tamaño máximo
    size = 0
    first_chunk = True
    try:
        with dest.open("wb") as buffer:
            while chunk := await file.read(CHUNK_SIZE):
                if first_chunk:
                    if not chunk.startswith(PDF_MAGIC):
                        raise HTTPException(
                            status_code=status.HTTP_400_BAD_REQUEST,
                            detail="El archivo no es un PDF válido (cabecera incorrecta).",
                        )
                    first_chunk = False
                size += len(chunk)
                if size > settings.max_upload_bytes:
                    raise HTTPException(
                        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                        detail=f"Archivo demasiado grande (máx {settings.max_upload_mb} MB).",
                    )
                buffer.write(chunk)
    except Exception:
        dest.unlink(missing_ok=True)  # limpiar archivo parcial ante cualquier error
        raise
    finally:
        await file.close()

    if size == 0:
        dest.unlink(missing_ok=True)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo está vacío.",
        )

    # 4) Extraer texto (no es fatal si falla: el PDF ya quedó guardado)
    num_pages = char_count = None
    likely_scanned = None
    text_preview = warning = None
    try:
        doc = extract_text_from_pdf(dest)
        (settings.upload_dir / f"{file_id}.txt").write_text(doc.text, encoding="utf-8")
        num_pages = doc.num_pages
        char_count = doc.char_count
        likely_scanned = doc.likely_scanned
        text_preview = doc.text[:500]
        if doc.likely_scanned:
            warning = (
                "El PDF parece escaneado (poca o nula capa de texto). "
                "Necesitará OCR para poder auditarlo."
            )
    except Exception as e:  # noqa: BLE001 — degradamos con gracia en la demo
        warning = f"No se pudo extraer el texto del PDF: {e}"

    return UploadResponse(
        id=file_id,
        filename=original_name,
        stored_as=dest.name,
        size_bytes=size,
        content_type=file.content_type,
        num_pages=num_pages,
        char_count=char_count,
        likely_scanned=likely_scanned,
        text_preview=text_preview,
        warning=warning,
    )
