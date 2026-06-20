'use client';

import { useApp } from '@/context/RoleContext';
import DashboardDocente from '@/components/docente/DashboardDocente';
import CalendarioEntregas from '@/components/ui/CalendarioEntregas';

export default function Home() {
  const { role, activeTab } = useApp();

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {role === 'docente' ? (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'inicio' ? 'Mis Evidencias' : 'Calendario'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">Sube y gestiona documentos para la acreditación.</p>
          </div>
          
          {activeTab === 'inicio' && <DashboardDocente />}
          {activeTab === 'calendario' && <CalendarioEntregas />}
        </>
      ) : (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'inicio' && 'Control de Calidad'}
              {activeTab === 'calendario' && 'Calendario Institucional'}
              {activeTab === 'evidencias' && 'Bandeja de Evidencias'}
              {activeTab === 'matriz' && 'Matriz de Cobertura'}
              {activeTab === 'diagnostico' && 'Diagnóstico Institucional'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">Monitoreo integral y análisis IA.</p>
          </div>

          {activeTab === 'inicio' && (
            <div className="h-64 border-2 border-dashed border-slate-200/60 rounded-2xl flex items-center justify-center bg-white/40 backdrop-blur-sm text-slate-400">
              [Dashboard Calidad - KPIs]
            </div>
          )}
          {activeTab === 'calendario' && <CalendarioEntregas />}
          {activeTab === 'evidencias' && (
            <div className="h-64 border-2 border-dashed border-slate-200/60 rounded-2xl flex items-center justify-center bg-white/40 backdrop-blur-sm text-slate-400">
              [Bandeja de Validación de Documentos]
            </div>
          )}
          {activeTab === 'matriz' && (
            <div className="h-64 border-2 border-dashed border-slate-200/60 rounded-2xl flex items-center justify-center bg-white/40 backdrop-blur-sm text-slate-400">
              [Matriz Semáforo por Estándares]
            </div>
          )}
          {activeTab === 'diagnostico' && (
            <div className="h-64 border-2 border-dashed border-slate-200/60 rounded-2xl flex items-center justify-center bg-white/40 backdrop-blur-sm text-slate-400">
              [Reporte de Vacíos IA y Plan de Mejora]
            </div>
          )}
        </>
      )}
    </div>
  );
}