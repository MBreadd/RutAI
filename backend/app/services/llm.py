"""Clientes LLM.

Groq y Gemini se consumen con el MISMO SDK de OpenAI: ambos exponen un endpoint
compatible con la API de OpenAI; solo cambian base_url / api_key / modelo.
"""
import json
import time
from functools import lru_cache

from openai import APIConnectionError, InternalServerError, OpenAI, RateLimitError

from app.config import get_settings

# Errores transitorios que justifican reintento (sobrecarga, rate limit, red).
_TRANSIENT = (InternalServerError, RateLimitError, APIConnectionError)

settings = get_settings()


@lru_cache
def _client(provider: str):
    if provider == "groq":
        if not settings.groq_api_key:
            raise RuntimeError("Falta GROQ_API_KEY en backend/.env")
        return OpenAI(api_key=settings.groq_api_key, base_url=settings.groq_base_url), settings.groq_model
    if provider == "gemini":
        if not settings.gemini_api_key:
            raise RuntimeError("Falta GEMINI_API_KEY en backend/.env")
        return OpenAI(api_key=settings.gemini_api_key, base_url=settings.gemini_base_url), settings.gemini_model
    raise ValueError(f"Proveedor LLM desconocido: {provider}")


def _parse_json(content: str | None) -> dict:
    """Parsea JSON tolerando fences ```json y texto alrededor."""
    text = (content or "").strip()
    if text.startswith("```"):
        text = text.strip("`")
        if text.lstrip().lower().startswith("json"):
            text = text.lstrip()[4:]
    text = text.strip()
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        start, end = text.find("{"), text.rfind("}")
        if start != -1 and end > start:
            return json.loads(text[start : end + 1])
        raise


def complete_json(
    provider: str,
    system: str,
    user: str,
    *,
    temperature: float = 0.1,
    max_tokens: int = 4096,
    retries: int = 3,
) -> dict:
    """Llama al modelo forzando salida JSON y devuelve el dict ya parseado.

    Reintenta ante errores transitorios (503/429/red) y ante JSON truncado: los
    modelos 'flash' con razonamiento a veces agotan el presupuesto de tokens.
    """
    client, model = _client(provider)
    last_err: Exception | None = None
    for attempt in range(retries):
        try:
            resp = client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": system},
                    {"role": "user", "content": user},
                ],
                temperature=temperature,
                max_tokens=max_tokens,
                response_format={"type": "json_object"},
            )
            return _parse_json(resp.choices[0].message.content)
        except (*_TRANSIENT, json.JSONDecodeError) as e:
            last_err = e
            if attempt < retries - 1:
                time.sleep(2 ** attempt)  # backoff: 1s, 2s
    raise last_err  # type: ignore[misc]
