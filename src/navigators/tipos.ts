import type { NavigatorScreenParams } from '@react-navigation/native';

export type RutasPestanas = { Progreso: undefined; Rutinas: undefined };
export type RutasMenu = {
  MiEntrenamiento: NavigatorScreenParams<RutasPestanas> | undefined;
  Configuracion: undefined;
};
export type RutasPila = {
  MenuPrincipal: NavigatorScreenParams<RutasMenu> | undefined;
  Detail: { id: string };
  AddRoutine: { id?: string } | undefined;
};
