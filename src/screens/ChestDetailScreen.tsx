import { Image, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { estilos } from './estilos';

export default function DetallePecho() {
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.encabezado}>Rutina de Pecho</Text>
        <Text style={estilos.descripcion}>ARMON · Guía visual de ejercicios</Text>
        <Image source={require('../../assets/images/pecho.jpg')} style={estilos.imagenPecho}
          accessibilityLabel="Ejercicios de pecho: press de banca, press inclinado, aperturas con mancuernas, cruces en polea, flexiones y press en máquina" />
        <Text style={estilos.descripcion}>Usa la flecha del encabezado para volver a tus rutinas.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
