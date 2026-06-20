# RutAI — Backend (FastAPI)

API en Python para RutAI.

## Requisitos
- Python 3.11+

## Instalación

```bash
cd backend
python -m venv .venv

# Windows (PowerShell)
.venv\Scripts\Activate.ps1
# Linux / macOS
# source .venv/bin/activate

pip install -r requirements.txt
```

## Variables de entorno
Copia `.env.example` a `.env` y rellena tus keys:

```bash
cp .env.example .env   # en Windows: copy .env.example .env
```

## Ejecutar

```bash
uvicorn app.main:app --reload --port 8000
```

- Docs interactivas (Swagger): http://localhost:8000/docs
- Healthcheck: http://localhost:8000/health

## Endpoints

| Método | Ruta          | Descripción                          |
|--------|---------------|--------------------------------------|
| GET    | `/health`     | Estado del servicio                  |
| POST   | `/api/upload` | Sube un archivo PDF (máx. 20 MB)     |

### Probar la subida

```bash
# bash / curl
curl -F "file=@documento.pdf" http://localhost:8000/api/upload
```

```powershell
# PowerShell
curl.exe -F "file=@documento.pdf" http://localhost:8000/api/upload
```

Respuesta `201`:
```json
{
  "id": "9f3c...",
  "filename": "documento.pdf",
  "stored_as": "9f3c....pdf",
  "size_bytes": 154320,
  "content_type": "application/pdf"
}
```

Los archivos se guardan en `backend/uploads/` (ignorado por git).
