'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Role } from '@/types';

export type Tab = 'inicio' | 'calendario' | 'evidencias' | 'matriz' | 'diagnostico';

interface AppContextType {
  role: Role;
  toggleRole: () => void;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('docente');
  const [activeTab, setActiveTab] = useState<Tab>('inicio');

  const toggleRole = () => {
    setRole((prev) => {
      const newRole = prev === 'docente' ? 'calidad' : 'docente';
      setActiveTab('inicio'); 
      return newRole;
    });
  };

  return (
    <AppContext.Provider value={{ role, toggleRole, activeTab, setActiveTab }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp debe usarse dentro de un AppProvider');
  return context;
}