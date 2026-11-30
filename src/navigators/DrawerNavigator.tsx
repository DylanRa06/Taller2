import Ionicons from '@expo/vector-icons/Ionicons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Configuracion from '../screens/SettingsScreen';
import NavegacionPestanas from './TabNavigator';
import type { RutasMenu } from './tipos';

const Menu = createDrawerNavigator<RutasMenu>();

export default function MenuLateral() {
  return (
    <Menu.Navigator initialRouteName="MiEntrenamiento" screenOptions={{
      headerTitleAlign: 'center', headerTintColor: '#0866d9',
      drawerActiveTintColor: '#0866d9', drawerActiveBackgroundColor: '#e7f0ff',
    }}>
      <Menu.Screen name="MiEntrenamiento" component={NavegacionPestanas} options={{
        title: 'Mi Entrenamiento',
        drawerIcon: ({ color, size: tamano }) => <Ionicons name="barbell-outline" color={color} size={tamano} />,
      }} />
      <Menu.Screen name="Configuracion" component={Configuracion} options={{
        title: 'Configuración',
        drawerIcon: ({ color, size: tamano }) => <Ionicons name="settings-outline" color={color} size={tamano} />,
      }} />
    </Menu.Navigator>
  );
}
