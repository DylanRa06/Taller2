import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Progreso from '../screens/ProgressScreen';
import ListaRutinas from '../screens/RoutineListScreen';
import type { RutasPestanas } from './tipos';

const Pestanas = createBottomTabNavigator<RutasPestanas>();

export default function NavegacionPestanas() {
  return (
    <Pestanas.Navigator screenOptions={({ route: ruta }) => ({
      headerShown: false,
      tabBarActiveTintColor: '#0866d9',
      tabBarInactiveTintColor: '#64748b',
      tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      tabBarIcon: ({ focused: seleccionada, color, size: tamano }) => {
        const icono = ruta.name === 'Progreso'
          ? (seleccionada ? 'stats-chart' : 'stats-chart-outline')
          : (seleccionada ? 'barbell' : 'barbell-outline');
        return <Ionicons name={icono} size={tamano} color={color} />;
      },
    })}>
      <Pestanas.Screen name="Progreso" component={Progreso} />
      <Pestanas.Screen name="Rutinas" component={ListaRutinas} />
    </Pestanas.Navigator>
  );
}
