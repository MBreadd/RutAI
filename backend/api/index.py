# Punto de entrada para Vercel (Python serverless / ASGI).
# Vercel detecta la variable `app` (FastAPI es ASGI) y la sirve.
from app.main import app  # noqa: F401
