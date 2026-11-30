# ARMON · GymPro — Taller 2

Aplicación visual de entrenamiento desarrollada para el taller Arquitectura de Navegación. No almacena datos ni simula resultados de progreso. Utiliza las dos imágenes proporcionadas en `assets/images/armon.jpg` y `assets/images/pecho.jpg`.

## Descargar cambios y ejecutar (PowerShell)

```powershell
git pull origin main
npm.cmd install
npx.cmd expo start --clear
```

En Git Bash utiliza `npm install` y `npx expo start --clear`.

## Arquitectura solicitada

El paso 4 del documento pide una pila principal en App.tsx. Por eso la estructura real es Stack → Drawer → Tabs; DetallePecho es la segunda pantalla de esa pila. Al abrirla, cubre el menú y las pestañas y el Stack muestra automáticamente la flecha para volver.

- `App.tsx`: primera línea de Gesture Handler, GestureHandlerRootView, SafeAreaProvider, NavigationContainer y pila principal. Se oculta el encabezado de MenuPrincipal y se configura el deslizamiento del detalle.
- `src/navigators/DrawerNavigator.tsx`: Mi Entrenamiento (carga todo TabNavigator) y Configuración, ambos con iconos.
- `src/navigators/TabNavigator.tsx`: Progreso y Rutinas, con iconos diferentes y colores de selección.
- `src/screens/SettingsScreen.tsx`: Configuración.
- `src/screens/ProgressScreen.tsx`: Progreso y logo Armon.
- `src/screens/RoutineListScreen.tsx`: presentación visual de la rutina y botón exacto Ver Rutina de Pecho.
- `src/screens/ChestDetailScreen.tsx`: detalle desplazable e imagen completa de los seis ejercicios.
- `src/navigators/tipos.ts`: nombres de rutas y tipos en español.
- `src/screens/estilos.ts`: estilos en español: pantalla, encabezado, descripcion, tarjeta, boton, etc.

Los nombres de archivos conservan los del enunciado. Las funciones, variables y estilos propios están en español. Propiedades de las bibliotecas como headerShown, screenOptions, flex o onPress mantienen sus nombres obligatorios. Se utiliza React Navigation para seguir lo pedido por el taller y los videos.

## Verificación de la navegación en el celular

1. Abrir el menú de tres líneas: deben verse Mi Entrenamiento y Configuración con sus iconos.
2. Entrar a Configuración y comprobar que no tiene pestañas.
3. Volver al menú y entrar a Mi Entrenamiento.
4. Alternar Progreso y Rutinas: cada pestaña debe mostrar su pantalla e icono.
5. En Rutinas, pulsar Ver Rutina de Pecho.
6. Comprobar que DetallePecho se desliza encima y oculta pestañas y menú.
7. Usar la flecha Atrás: deben reaparecer Rutinas y las pestañas.
8. Desplazar el detalle para ver la imagen completa.

## Entregables que debes capturar

- Captura 1: menú lateral abierto, con Mi Entrenamiento y Configuración y sus iconos.
- Captura 2: Mi Entrenamiento con las pestañas Progreso y Rutinas y sus iconos visibles.
- Video real de unos 15 segundos: abrir menú → Mi Entrenamiento → Rutinas → Ver Rutina de Pecho → regresar con la flecha. El detalle debe tapar las pestañas.
- Enlace del repositorio: https://github.com/DylanRa06/Taller2

Las capturas y el video deben realizarse desde tu celular; no se sustituyen por imágenes generadas.

## Comprobaciones del código

```bash
npx tsc --noEmit
npx expo lint
npx expo export --platform android
```

Las imágenes del repositorio son JPEG reales. Si las reemplazas, conserva los nombres o actualiza sus require. El póster de pecho debe mostrarse con resizeMode contain para conservar los seis ejercicios.
