'use client';

import type { AuditResult } from '@/lib/api';

const NIVEL: Record<number, { label: string; badge: string }> = {
  0: { label: 'No Logrado', badge: 'bg-red-50 text-red-700 ring-red-200' },
  1: { label: 'Nivel 1 · Existe e implementado', badge: 'bg-amber-50 text-amber-700 ring-amber-200' },
  2: { label: 'Nivel 2 · Se mide y monitorea', badge: 'bg-blue-50 text-blue-700 ring-blue-200' },
  3: { label: 'Nivel 3 · Se mejora con resultados', badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
};

function confColor(c: number) {
  if (c >= 0.75) return 'bg-emerald-500';
  if (c >= 0.5) return 'bg-amber-500';
  return 'bg-red-500';
}

export default function AuditResultCard({ result }: { result: AuditResult }) {
  if (!result.corresponde_dimension_I) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
        <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          No corresponde a la Dimensión I
        </div>
        {result.justificacion && <p className="text-sm text-slate-500 mt-2">{result.justificacion}</p>}
      </div>
    );
  }

  const nivel = result.nivel_logro ?? 0;
  const meta = NIVEL[nivel] ?? NIVEL[0];
  const conf = Math.round((result.confianza ?? 0) * 100);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded">
            {result.estandar_codigo}
          </span>
          <span className={`text-sm font-semibold px-2.5 py-1 rounded-full ring-1 ${meta.badge}`}>
            {result.nivel_etiqueta || meta.label}
          </span>
        </div>
        <div className="flex items-center gap-2 min-w-[170px]">
          <span className="text-xs text-slate-400">Confianza</span>
          <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className={`h-full ${confColor(result.confianza ?? 0)}`} style={{ width: `${conf}%` }} />
          </div>
          <span className="text-xs font-semibold text-slate-600 tabular-nums">{conf}%</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {result.justificacion && (
          <p className="text-sm text-slate-600 leading-relaxed">{result.justificacion}</p>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <Section title="Aspectos sustentados" items={result.aspectos_sustentados} tone="ok" empty="Ninguno sustentado" />
          <Section title="Aspectos faltantes" items={result.aspectos_no_sustentados} tone="muted" empty="—" />
        </div>

        {result.alertas && result.alertas.length > 0 && (
          <Section title="Alertas" items={result.alertas} tone="alert" />
        )}
        {result.sugerencias_mejora && result.sugerencias_mejora.length > 0 && (
          <Section title="Sugerencias de mejora" items={result.sugerencias_mejora} tone="info" />
        )}
      </div>
    </div>
  );
}

function Section({
  title,
  items,
  tone,
  empty,
}: {
  title: string;
  items?: string[];
  tone: 'ok' | 'muted' | 'alert' | 'info';
  empty?: string;
}) {
  const dot = { ok: 'text-emerald-500', muted: 'text-slate-300', alert: 'text-red-500', info: 'text-blue-500' }[tone];
  const marker = { ok: '✓', muted: '•', alert: '!', info: '→' }[tone];

  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1.5">{title}</div>
      {items && items.length > 0 ? (
        <ul className="space-y-1.5">
          {items.map((t, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600">
              <span className={`${dot} font-bold shrink-0`}>{marker}</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-400">{empty ?? '—'}</p>
      )}
    </div>
  );
}
