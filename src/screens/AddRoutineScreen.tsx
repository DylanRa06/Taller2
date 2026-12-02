import { useEffect, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoutines } from '../context/RoutineContext';
import type { RutasPila } from '../navigators/tipos';
import { estilos } from './estilos';

type Propiedades = NativeStackScreenProps<RutasPila, 'AddRoutine'>;

export default function FormularioRutina({ navigation: navegacion, route: ruta }: Propiedades) {
  const { rutinas, addRoutine, updateRoutine } = useRoutines();
  const identificador = ruta.params?.id;
  const rutinaEncontrada = rutinas.find((rutina) => rutina.id === identificador);
  const [nombre, establecerNombre] = useState('');
  const [grupoMuscular, establecerGrupoMuscular] = useState('');
  const [duracionTexto, establecerDuracionTexto] = useState('');

  // El mismo formulario se abre vacío al crear, o con los datos al editar.
  // El enunciado exige precargar los campos mediante useEffect.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    establecerNombre(rutinaEncontrada?.name ?? '');
    establecerGrupoMuscular(rutinaEncontrada?.muscleGroup ?? '');
    establecerDuracionTexto(rutinaEncontrada ? String(rutinaEncontrada.duration) : '');
  }, [rutinaEncontrada]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function guardarRutina() {
    if (!nombre.trim() || !grupoMuscular.trim() || !duracionTexto.trim()) {
      Alert.alert('Campos incompletos', 'Completa el nombre, el grupo muscular y la duración.');
      return;
    }
    // Aceptamos coma decimal, pero rechazamos texto como «45 minutos».
    const textoNormalizado = duracionTexto.trim().replace(',', '.');
    const duracion = parseFloat(textoNormalizado);
    if (!/^\d+(\.\d+)?$/.test(textoNormalizado) || !Number.isFinite(duracion) || duracion <= 0) {
      Alert.alert('Duración inválida', 'Ingresa una duración numérica mayor que cero, por ejemplo 45.');
      return;
    }
    if (identificador && !rutinaEncontrada) {
      Alert.alert('Rutina no encontrada', 'Esta rutina ya no está disponible. Regresa a la lista.');
      return;
    }
    const datos = { name: nombre.trim(), muscleGroup: grupoMuscular.trim(), duration: duracion };
    if (identificador) updateRoutine(identificador, datos);
    else addRoutine(datos);
    navegacion.goBack();
  }

  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={estilos.flexible} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={estilos.formulario} keyboardShouldPersistTaps="handled">
          <Text style={estilos.encabezado}>{identificador ? 'Editar rutina' : 'Nueva rutina'}</Text>
          <Text style={estilos.descripcion}>Planifica tu próximo entrenamiento con ARMON.</Text>
          <Text style={estilos.etiqueta}>Nombre</Text>
          <TextInput accessibilityLabel="Nombre de la rutina" style={estilos.entrada}
            placeholder="Ej.: Pecho y Tríceps" value={nombre} onChangeText={establecerNombre} />
          <Text style={estilos.etiqueta}>Grupo muscular</Text>
          <TextInput accessibilityLabel="Grupo muscular" style={estilos.entrada}
            placeholder="Ej.: Pecho y tríceps" value={grupoMuscular} onChangeText={establecerGrupoMuscular} />
          <Text style={estilos.etiqueta}>Duración (minutos)</Text>
          <TextInput accessibilityLabel="Duración en minutos" style={estilos.entrada}
            placeholder="Ej.: 45" keyboardType="decimal-pad" value={duracionTexto} onChangeText={establecerDuracionTexto} />
          <Pressable accessibilityRole="button" style={estilos.boton} onPress={guardarRutina}>
            <Text style={estilos.textoBoton}>{identificador ? 'Guardar cambios' : 'Guardar rutina'}</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
