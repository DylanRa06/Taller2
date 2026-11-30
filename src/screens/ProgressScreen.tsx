import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { estilos } from './estilos';

export default function Progreso() {
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={estilos.centrado}>
        <Image source={require('../../assets/images/armon.jpg')} style={estilos.logo} accessibilityLabel="Logo de Armon" />
        <Ionicons name="stats-chart-outline" size={40} color="#0866d9" />
        <Text style={estilos.encabezado}>Progreso</Text>
        <Text style={estilos.descripcion}>Bienvenido a ARMON. Cada entrenamiento es un paso más hacia tus objetivos.</Text>
        <Text style={estilos.descripcion}>Consulta tus ejercicios en la pestaña Rutinas.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
