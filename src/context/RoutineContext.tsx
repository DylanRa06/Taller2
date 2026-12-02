import { createContext, useContext, useState, type ReactNode } from 'react';

// Los campos y las operaciones conservan los nombres pedidos en el taller.
export type Routine = {
  id: string;
  name: string;
  muscleGroup: string;
  duration: number;
  createdAt: string;
};
export type DatosRutina = Omit<Routine, 'id' | 'createdAt'>;
type ContextoRutinas = {
  rutinas: Routine[];
  addRoutine: (datos: DatosRutina) => void;
  updateRoutine: (id: string, datos: DatosRutina) => void;
  deleteRoutine: (id: string) => void;
};
const Contexto = createContext<ContextoRutinas | undefined>(undefined);
let secuencia = 0;

export function RoutineProvider({ children }: { children: ReactNode }) {
  const [rutinas, establecerRutinas] = useState<Routine[]>(() => [{
    id: 'rutina-inicial', name: 'Pecho y Tríceps', muscleGroup: 'Pecho y tríceps',
    duration: 45, createdAt: new Date().toISOString(),
  }]);

  function addRoutine(datos: DatosRutina) {
    const nuevaRutina: Routine = {
      ...datos, id: `${Date.now()}-${++secuencia}`, createdAt: new Date().toISOString(),
    };
    establecerRutinas((anteriores) => [...anteriores, nuevaRutina]);
  }
  function updateRoutine(id: string, datos: DatosRutina) {
    establecerRutinas((anteriores) => anteriores.map((rutina) =>
      rutina.id === id ? { ...rutina, ...datos } : rutina));
  }
  function deleteRoutine(id: string) {
    establecerRutinas((anteriores) => anteriores.filter((rutina) => rutina.id !== id));
  }
  return (
    <Contexto.Provider value={{ rutinas, addRoutine, updateRoutine, deleteRoutine }}>
      {children}
    </Contexto.Provider>
  );
}

export function useRoutines() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useRoutines debe utilizarse dentro de RoutineProvider.');
  return contexto;
}
