import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RutasPila } from '../navigators/tipos';
import { estilos } from './estilos';

export default function ListaRutinas() {
  const navegacion = useNavigation<NativeStackNavigationProp<RutasPila>>();
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={estilos.centrado}>
        <Text style={estilos.encabezado}>Rutinas</Text>
        <Text style={estilos.descripcion}>Explora tu entrenamiento con ARMON.</Text>
        <View style={estilos.tarjeta}>
          <Ionicons name="barbell-outline" size={56} color="#0866d9" />
          <Text style={estilos.subtitulo}>Entrenamiento de pecho</Text>
          <Text style={estilos.descripcion}>Press de banca, press inclinado, aperturas, cruces en polea, flexiones y press en máquina.</Text>
          {/* La pila principal recibe la acción desde las pestañas anidadas. */}
          <Pressable accessibilityRole="button" onPress={() => navegacion.navigate('DetallePecho')}
            style={({ pressed: presionado }) => [estilos.boton, presionado && estilos.botonPresionado]}>
            <Text style={estilos.textoBoton}>Ver Rutina de Pecho</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
