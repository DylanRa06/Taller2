import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoutines } from '../context/RoutineContext';
import type { RutasPila } from '../navigators/tipos';
import { estilos } from './estilos';

export default function ListaRutinas() {
  const navegacion = useNavigation<NativeStackNavigationProp<RutasPila>>();
  const { rutinas, deleteRoutine } = useRoutines();
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right']}>
      <FlatList
        data={rutinas}
        keyExtractor={(rutina) => rutina.id}
        contentContainerStyle={estilos.lista}
        ListHeaderComponent={<View style={estilos.presentacion}>
          <Text style={estilos.encabezado}>Mis rutinas</Text>
          <Text style={estilos.descripcion}>Organiza tu entrenamiento con ARMON.</Text>
        </View>}
        ListEmptyComponent={<View style={estilos.tarjeta}>
          <Ionicons name="barbell-outline" size={48} color="#0866d9" />
          <Text style={estilos.subtitulo}>Todavía no tienes rutinas</Text>
          <Text style={estilos.descripcion}>Pulsa + para crear la primera.</Text>
        </View>}
        renderItem={({ item: rutina }) => (
          <View style={estilos.tarjeta}>
            <Text style={estilos.subtitulo}>{rutina.name}</Text>
            <Text style={estilos.descripcion}>{rutina.muscleGroup}</Text>
            <Text style={estilos.duracion}>{rutina.duration} mins</Text>
            <View style={estilos.acciones}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Ver detalles de ${rutina.name}`}
                style={estilos.botonIcono} onPress={() => navegacion.navigate('Detail', { id: rutina.id })}>
                <Ionicons name="eye-outline" size={25} color="#0866d9" />
                <Text style={estilos.etiquetaAccion}>Ver</Text>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`Editar ${rutina.name}`}
                style={estilos.botonIcono} onPress={() => navegacion.navigate('AddRoutine', { id: rutina.id })}>
                <Ionicons name="pencil-outline" size={25} color="#925900" />
                <Text style={estilos.etiquetaAccion}>Editar</Text>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`Eliminar ${rutina.name}`}
                style={estilos.botonIcono} onPress={() => deleteRoutine(rutina.id)}>
                <Ionicons name="trash-outline" size={25} color="#c62828" />
                <Text style={estilos.etiquetaAccion}>Eliminar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      <Pressable accessibilityRole="button" accessibilityLabel="Crear nueva rutina"
        style={estilos.botonFlotante} onPress={() => navegacion.navigate('AddRoutine')}>
        <Ionicons name="add" size={32} color="#ffffff" />
      </Pressable>
    </SafeAreaView>
  );
}
