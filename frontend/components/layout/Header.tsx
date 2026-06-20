'use client';

import { useApp } from '@/context/RoleContext';

export default function Header() {
  const { role, toggleRole, activeTab, setActiveTab } = useApp();

  return (
    <div className="w-full px-4 pt-4 pb-2 sticky top-0 z-50">
      <header className="max-w-6xl mx-auto bg-white/70 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl px-6 py-3 flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            E
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-slate-800 text-sm tracking-tight">Autoevaluación</h1>
            <p className="text-[11px] text-slate-500 font-medium">Gestión Estratégica</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('inicio')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'inicio' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Dashboard
          </button>
          
          <button 
            onClick={() => setActiveTab('calendario')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'calendario' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Calendario
          </button>
          
          {role === 'calidad' && (
            <>
              <button 
                onClick={() => setActiveTab('evidencias')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'evidencias' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Bandeja
              </button>
              <button 
                onClick={() => setActiveTab('matriz')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'matriz' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Matriz
              </button>
              <button 
                onClick={() => setActiveTab('diagnostico')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'diagnostico' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Diagnóstico IA
              </button>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-4 ml-2">
          <span className={`text-[10px] font-bold uppercase tracking-wider ${role === 'docente' ? 'text-blue-600' : 'text-slate-400'}`}>Doc</span>
          <button 
            onClick={toggleRole}
            className="relative inline-flex h-5 w-9 items-center rounded-full bg-slate-200 transition-colors focus:outline-none"
          >
            <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${role === 'calidad' ? 'translate-x-5 bg-blue-600 shadow-md' : 'translate-x-1 shadow-sm'}`} />
          </button>
          <span className={`text-[10px] font-bold uppercase tracking-wider ${role === 'calidad' ? 'text-blue-600' : 'text-slate-400'}`}>Cal</span>
        </div>
        
      </header>
    </div>
  );
}