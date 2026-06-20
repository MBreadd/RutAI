// Cliente tipado del backend RutAI (FastAPI).
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface UploadResponse {
  id: string;
  filename: string;
  stored_as: string;
  size_bytes: number;
  content_type: string | null;
  num_pages: number | null;
  char_count: number | null;
  likely_scanned: boolean | null;
  text_preview: string | null;
  warning: string | null;
}

export interface AuditResult {
  corresponde_dimension_I: boolean;
  estandar_codigo: string | null;
  factor?: string;
  nivel_logro?: number;
  nivel_etiqueta?: string;
  confianza: number;
  justificacion: string;
  aspectos_sustentados?: string[];
  aspectos_no_sustentados?: string[];
  alertas?: string[];
  sugerencias_mejora?: string[];
  // metadatos del pipeline multi-agente (modelo por agente, reconciliación, etc.)
  _meta?: Record<string, unknown>;
}

async function detail(res: Response): Promise<string> {
  try {
    const data = await res.json();
    return (data?.detail as string) || `Error ${res.status}`;
  } catch {
    return `Error ${res.status}`;
  }
}

/** Sube un PDF a /api/upload. Devuelve metadatos + extracción de texto. */
export async function uploadDocument(file: File): Promise<UploadResponse> {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(`${API_URL}/api/upload`, { method: 'POST', body: fd });
  if (!res.ok) throw new Error(await detail(res));
  return res.json();
}

/** Audita un documento ya subido (por id) con el pipeline multi-agente. */
export async function auditDocument(documentId: string): Promise<AuditResult> {
  const res = await fetch(`${API_URL}/api/audit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ document_id: documentId }),
  });
  if (!res.ok) throw new Error(await detail(res));
  return res.json();
}

export interface AnalyzeResult extends AuditResult {
  _documento?: {
    filename: string;
    num_pages: number | null;
    char_count: number | null;
    likely_scanned: boolean | null;
    warning: string | null;
  };
}

/** Sube + extrae + audita en UNA sola request (stateless, apto para Vercel). */
export async function analyzeDocument(file: File): Promise<AnalyzeResult> {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(`${API_URL}/api/analyze`, { method: 'POST', body: fd });
  if (!res.ok) throw new Error(await detail(res));
  return res.json();
}
