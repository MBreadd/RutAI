'use client';

import { useApp } from '@/context/RoleContext';

export default function CalendarioEntregas() {
  const { role } = useApp();

  // Datos simulados (próximos a reemplazar con Supabase)
  const entregas = [
    { id: 1, dia: '12', mes: 'Jun', titulo: 'Plan Operativo', estandar: '1.1.1', estado: 'Aceptado', color: 'bg-emerald-100 text-emerald-700' },
    { id: 2, dia: '15', mes: 'Jun', titulo: 'Actas de Reunión', estandar: '1.1.2', estado: 'En revisión', color: 'bg-blue-100 text-blue-700' },
    { id: 3, dia: '18', mes: 'Jun', titulo: 'Reporte Siniestros', estandar: '1.1.3', estado: 'Falta evidencia', color: 'bg-amber-100 text-amber-700' },
    { id: 4, dia: '20', mes: 'Jun', titulo: 'FODA Institucional', estandar: '1.1.1', estado: 'Riesgo alto', color: 'bg-red-100 text-red-700' },
  ];

  return (
    <div className="bg-white/60 backdrop-blur-xl border border-white/80 shadow-sm rounded-2xl p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            {role === 'docente' ? 'Mi Calendario de Entregas' : 'Flujo General de Evidencias'}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {role === 'docente' ? 'Visualiza tus documentos por fecha límite.' : 'Monitorea el ingreso de documentos en tiempo real.'}
          </p>
        </div>
        
        {/* Filtro rápido */}
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            Este Mes
          </button>
          <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm">
            + Nuevo Evento
          </button>
        </div>
      </div>

      {/* Grid del Calendario / Línea de tiempo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {entregas.map((entrega) => (
          <div key={entrega.id} className="group relative bg-white/50 border border-slate-200 hover:border-blue-300 rounded-2xl p-5 transition-all hover:shadow-md hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-slate-900 text-white text-center rounded-xl px-3 py-2 shadow-sm">
                <span className="block text-sm font-bold">{entrega.dia}</span>
                <span className="block text-[10px] uppercase tracking-wider">{entrega.mes}</span>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${entrega.color}`}>
                {entrega.estado}
              </span>
            </div>
            
            <h4 className="font-semibold text-slate-800 text-sm mb-1">{entrega.titulo}</h4>
            <div className="flex items-center gap-2 mt-3 text-xs text-slate-500 font-medium">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
              Estándar {entrega.estandar}
            </div>

            {/* Efecto hover Glassmorphism para "Ver Detalle" */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button className="px-5 py-2 bg-white text-slate-900 font-semibold text-xs rounded-xl shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                Abrir Evidencia
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}