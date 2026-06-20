'use client';

import { useState } from 'react';
import FormularioSubida from './FormularioSubida';
import AuditResultCard from '@/components/ui/AuditResultCard';
import type { AuditResult } from '@/lib/api';

export default function DashboardDocente() {
  const [audit, setAudit] = useState<{ result: AuditResult; filename: string; declarado: string } | null>(null);

  return (
    <div className="space-y-6">
      {/* Tarjetas Superiores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/60 backdrop-blur-md border border-slate-200/60 p-5 rounded-2xl shadow-sm">
          <p className="text-sm font-medium text-slate-500">Evidencias Enviadas</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">12</p>
        </div>
        <div className="bg-white/60 backdrop-blur-md border border-amber-200/60 p-5 rounded-2xl shadow-sm">
          <p className="text-sm font-medium text-amber-600">Evidencias Observadas</p>
          <p className="text-3xl font-bold text-amber-700 mt-1">2</p>
        </div>
        <div className="bg-white/60 backdrop-blur-md border border-emerald-200/60 p-5 rounded-2xl shadow-sm">
          <p className="text-sm font-medium text-emerald-600">Evidencias Aceptadas</p>
          <p className="text-3xl font-bold text-emerald-700 mt-1">8</p>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Izquierda: Formulario (Ocupa 1 tercio) */}
        <div className="col-span-1">
          <FormularioSubida onResult={setAudit} />
        </div>

        {/* Columna Derecha: Resultado del análisis IA (Ocupa 2 tercios) */}
        <div className="col-span-1 lg:col-span-2">
          {audit ? (
            <div className="bg-white/60 backdrop-blur-xl border border-white/80 shadow-sm rounded-2xl p-6 space-y-4">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-800 truncate">{audit.filename}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Declarado: <span className="font-semibold">{audit.declarado}</span>
                  {audit.result.corresponde_dimension_I && audit.result.estandar_codigo && (
                    <>
                      {' · IA detectó: '}
                      <span className="font-semibold">{audit.result.estandar_codigo}</span>
                      {audit.result.estandar_codigo !== audit.declarado && (
                        <span className="ml-1 text-amber-600">(difiere de lo declarado)</span>
                      )}
                    </>
                  )}
                </p>
              </div>
              <AuditResultCard result={audit.result} />
            </div>
          ) : (
            <div className="bg-white/60 backdrop-blur-xl border border-white/80 shadow-sm rounded-2xl p-6 h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 text-center">
              <svg className="w-16 h-16 mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>Sube una evidencia para ver el análisis de la IA aquí</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}