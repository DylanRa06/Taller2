import Ionicons from '@expo/vector-icons/Ionicons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoutines } from '../context/RoutineContext';
import type { RutasPila } from '../navigators/tipos';
import { estilos } from './estilos';

type Propiedades = NativeStackScreenProps<RutasPila, 'Detail'>;

export default function DetalleRutina({ route: ruta }: Propiedades) {
  const { rutinas } = useRoutines();
  const rutina = rutinas.find((elemento) => elemento.id === ruta.params.id);
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.centrado}>
        {rutina ? <>
          <Ionicons name="barbell-outline" size={64} color="#0866d9" />
          <Text style={estilos.encabezado}>{rutina.name}</Text>
          <Text style={estilos.descripcion}>ARMON · Detalle de la rutina</Text>
          <View style={estilos.tarjeta}>
            <Text style={estilos.etiqueta}>Grupo muscular</Text>
            <Text style={estilos.subtitulo}>{rutina.muscleGroup}</Text>
            <Text style={estilos.etiqueta}>Duración</Text>
            <Text style={estilos.duracion}>{rutina.duration} minutos</Text>
            <Text style={estilos.etiqueta}>Fecha de creación</Text>
            <Text style={estilos.descripcion}>{new Date(rutina.createdAt).toLocaleString('es-EC')}</Text>
            <Text style={estilos.etiqueta}>Identificador</Text>
            <Text selectable style={estilos.descripcion}>{rutina.id}</Text>
          </View>
        </> : <Text style={estilos.encabezado}>Rutina no encontrada</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}
