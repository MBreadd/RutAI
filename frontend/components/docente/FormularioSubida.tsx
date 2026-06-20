'use client';

import { useRef, useState } from 'react';
import { analyzeDocument, type AuditResult } from '@/lib/api';

const ESTANDARES = [
  { code: '1.1.1', label: '1.1.1 — Decisiones basadas en evidencias' },
  { code: '1.1.2', label: '1.1.2 — Optimización de recursos (perfiles FID)' },
  { code: '1.1.3', label: '1.1.3 — Sistema de gestión de información' },
  { code: '1.1.4', label: '1.1.4 — Gobernanza digital y uso ético de IA' },
  { code: '1.2.1', label: '1.2.1 — Comunidades de aprendizaje' },
  { code: '1.2.2', label: '1.2.2 — Clima institucional positivo' },
];

type Status = 'idle' | 'subiendo' | 'auditando' | 'listo' | 'error';

interface Props {
  onResult?: (data: { result: AuditResult; filename: string; declarado: string }) => void;
}

export default function FormularioSubida({ onResult }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [estandar, setEstandar] = useState('1.1.1');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const busy = status === 'subiendo' || status === 'auditando';

  function pickFile(f: File | null) {
    setFile(f);
    setStatus('idle');
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError('Adjunta un archivo PDF.');
      return;
    }
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Por ahora solo se aceptan archivos PDF (imágenes próximamente).');
      return;
    }
    try {
      setStatus('auditando');
      const result = await analyzeDocument(file);
      setStatus('listo');
      onResult?.({ result, filename: file.name, declarado: estandar });
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Error desconocido al procesar el documento.');
    }
  }

  return (
    <div className="bg-white/60 backdrop-blur-xl border border-white/80 shadow-sm rounded-2xl p-6">
      <h3 className="text-lg font-bold text-slate-800 mb-1">Subir Nueva Evidencia</h3>
      <p className="text-sm text-slate-500 mb-6">Completa los datos y adjunta el documento sustentatorio.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Título de la evidencia</label>
          <input
            type="text"
            required
            className="w-full px-4 py-2.5 rounded-xl bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
            placeholder="Ej. Plan Operativo Institucional 2026"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Descripción breve</label>
          <textarea
            required
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm resize-none"
            placeholder="Describe brevemente el contenido del documento..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Estándar a sustentar</label>
          <select
            value={estandar}
            onChange={(e) => setEstandar(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm text-slate-700"
          >
            {ESTANDARES.map((s) => (
              <option key={s.code} value={s.code}>
                {s.label}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 mt-1">
            La IA verificará si el documento realmente corresponde a este estándar.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Archivo (PDF)</label>
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0];
              if (f) pickFile(f);
            }}
            className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl hover:bg-slate-50/50 transition-colors bg-white/30 cursor-pointer"
          >
            <div className="space-y-1 text-center">
              <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {file ? (
                <p className="text-sm font-medium text-slate-700 break-all">{file.name}</p>
              ) : (
                <div className="flex text-sm text-slate-600 justify-center">
                  <span className="font-medium text-blue-600">Sube un archivo</span>
                  <p className="pl-1">o arrástralo aquí</p>
                </div>
              )}
              <p className="text-xs text-slate-500">PDF hasta 20MB</p>
            </div>
            <input
              ref={inputRef}
              type="file"
              className="sr-only"
              accept="application/pdf"
              onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all disabled:opacity-50"
        >
          {busy && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
          {status === 'subiendo'
            ? 'Subiendo y extrayendo…'
            : status === 'auditando'
            ? 'Analizando con IA…'
            : 'Subir y analizar'}
        </button>
      </form>
    </div>
  );
}
