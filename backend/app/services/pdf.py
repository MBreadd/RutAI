"""Extracción de texto de los PDF subidos por el usuario."""
import io
from dataclasses import dataclass, field
from pathlib import Path

from pypdf import PdfReader
from pypdf.errors import PdfReadError

# Por debajo de este promedio de caracteres por página, el PDF probablemente
# está escaneado (es una imagen, no tiene capa de texto) y necesitaría OCR.
MIN_CHARS_PER_PAGE = 20


@dataclass
class ExtractedDocument:
    num_pages: int
    char_count: int
    text: str
    likely_scanned: bool
    pages: list[str] = field(default_factory=list)


def _extract(reader: PdfReader) -> ExtractedDocument:
    # Algunos PDF vienen "encriptados" pero sin clave; intentamos abrirlos vacíos.
    if reader.is_encrypted and reader.decrypt("") == 0:
        raise ValueError("El PDF está protegido con contraseña.")

    pages: list[str] = []
    for page in reader.pages:
        try:
            pages.append((page.extract_text() or "").strip())
        except Exception:
            pages.append("")  # una página ilegible no debe tumbar todo el documento

    text = "\n\n".join(p for p in pages if p).strip()
    num_pages = len(reader.pages)
    char_count = len(text)
    likely_scanned = num_pages > 0 and (char_count / num_pages) < MIN_CHARS_PER_PAGE

    return ExtractedDocument(
        num_pages=num_pages,
        char_count=char_count,
        text=text,
        likely_scanned=likely_scanned,
        pages=pages,
    )


def extract_text_from_pdf(path: Path) -> ExtractedDocument:
    """Lee un PDF desde disco. Lanza ValueError si no es legible."""
    try:
        reader = PdfReader(str(path))
    except PdfReadError as e:
        raise ValueError(f"PDF ilegible o corrupto: {e}") from e
    return _extract(reader)


def extract_text_from_bytes(data: bytes) -> ExtractedDocument:
    """Lee un PDF desde memoria (sin tocar disco → apto para serverless)."""
    try:
        reader = PdfReader(io.BytesIO(data))
    except PdfReadError as e:
        raise ValueError(f"PDF ilegible o corrupto: {e}") from e
    return _extract(reader)
