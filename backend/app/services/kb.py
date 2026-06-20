"""Carga y consulta de la Base de Conocimiento (BD) SINEACE EESP — Dimensión I.

La BD es un Markdown (backend/app/knowledge/...). De ahí se extraen:
- el índice machine-readable (lista de estándares con palabras_clave),
- la rúbrica de niveles (sección 2),
- la sección oficial completa de cada estándar (enunciado + aspectos a considerar).
"""
import json
import re
from functools import lru_cache
from pathlib import Path

KB_PATH = Path(__file__).resolve().parent.parent / "knowledge" / "dimension_1_gestion_estrategica.md"


@lru_cache
def _raw() -> str:
    return KB_PATH.read_text(encoding="utf-8")


@lru_cache
def load_index() -> dict:
    """Devuelve el bloque JSON machine-readable (sección 6) de la BD."""
    for block in re.findall(r"```json\n(.*?)\n```", _raw(), re.S):
        obj = json.loads(block)
        if "estandares" in obj:
            return obj
    raise RuntimeError("No se encontró el índice machine-readable en la BD.")


def list_standards() -> list[dict]:
    return load_index()["estandares"]


@lru_cache
def get_rubric() -> str:
    """Texto completo de la sección 2 (rúbrica de niveles de logro)."""
    m = re.search(r"(## 2\. Rúbrica.*?)(?=\n## 3\.)", _raw(), re.S)
    return m.group(1).strip() if m else ""


@lru_cache
def get_standard_section(codigo: str) -> str:
    """Sección oficial completa de un estándar (### Estándar X.Y.Z ... hasta el siguiente título)."""
    m = re.search(rf"(### Estándar {re.escape(codigo)}\b.*?)(?=\n### |\n## )", _raw(), re.S)
    if not m:
        raise KeyError(f"Estándar no encontrado en la BD: {codigo}")
    return m.group(1).strip()
