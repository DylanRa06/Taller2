import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MenuLateral from './src/navigators/DrawerNavigator';
import DetalleRutina from './src/screens/RoutineDetailScreen';
import FormularioRutina from './src/screens/AddRoutineScreen';
import { RoutineProvider } from './src/context/RoutineContext';
import type { RutasPila } from './src/navigators/tipos';

const Pila = createNativeStackNavigator<RutasPila>();

export default function Aplicacion() {
  return (
    <GestureHandlerRootView style={estilos.contenedor}>
      <SafeAreaProvider>
        <RoutineProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <Pila.Navigator screenOptions={{ headerTintColor: '#0866d9', headerTitleAlign: 'center', animation: 'slide_from_right' }}>
              {/* El menú lateral ya tiene encabezado: ocultamos el de la pila. */}
              <Pila.Screen name="MenuPrincipal" component={MenuLateral} options={{ headerShown: false }} />
              {/* Fuera del Drawer y las Tabs: el detalle cubre ambos. */}
              <Pila.Screen name="Detail" component={DetalleRutina} options={{ title: 'Detalle de la rutina' }} />
              <Pila.Screen name="AddRoutine" component={FormularioRutina}
                options={({ route: ruta }) => ({ title: ruta.params?.id ? 'Editar rutina' : 'Nueva rutina' })} />
            </Pila.Navigator>
          </NavigationContainer>
        </RoutineProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const estilos = StyleSheet.create({ contenedor: { flex: 1 } });
