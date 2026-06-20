export type Role = 'docente' | 'calidad';

export interface Evidence {
  id: string;
  titulo: string;
  descripcion: string;
  estandar: '1.1.1' | '1.1.2' | '1.1.3';
  fecha: string;
  estado: 'Registrada' | 'En revisión' | 'Observación detectada' | 'Aceptada';
  autor: string;
  ultimoComentario?: string;
  // Campos exclusivos analizados por la IA para el Responsable de Calidad
  resumenIA?: string;
  clasificacionSugerida?: string;
  problemasIA?: string[];
  nivelConfianza?: number;
  fortalezasIA?: string[];
  debilidadesIA?: string[];
  recomendacionesIA?: string[];
}