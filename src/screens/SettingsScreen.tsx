import Ionicons from '@expo/vector-icons/Ionicons';
import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { estilos } from './estilos';

export default function Configuracion() {
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.centrado}>
        <Ionicons name="settings-outline" size={64} color="#0866d9" />
        <Text style={estilos.encabezado}>Configuración</Text>
        <Text style={estilos.descripcion}>ARMON · GymPro</Text>
        <Text style={estilos.descripcion}>Aplicación de entrenamiento. Versión 1.0.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
