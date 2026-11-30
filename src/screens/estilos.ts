import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#f4f7fc' },
  centrado: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 },
  contenido: { padding: 20, gap: 16, alignItems: 'center' },
  encabezado: { fontSize: 28, fontWeight: 'bold', color: '#142337', textAlign: 'center' },
  descripcion: { fontSize: 16, lineHeight: 24, color: '#475569', textAlign: 'center', maxWidth: 480 },
  logo: { width: 180, height: 180, borderRadius: 24, resizeMode: 'contain', backgroundColor: '#ffffff' },
  tarjeta: { backgroundColor: '#ffffff', borderRadius: 20, padding: 24, gap: 12, width: '100%', maxWidth: 540, alignItems: 'center' },
  subtitulo: { fontSize: 21, fontWeight: 'bold', color: '#142337', textAlign: 'center' },
  boton: { backgroundColor: '#0866d9', borderRadius: 14, paddingVertical: 16, paddingHorizontal: 24, alignItems: 'center' },
  botonPresionado: { opacity: 0.75 },
  textoBoton: { color: '#ffffff', fontWeight: 'bold', fontSize: 16, textAlign: 'center' },
  imagenPecho: { width: '100%', aspectRatio: 2 / 3, resizeMode: 'contain', borderRadius: 16, backgroundColor: '#ffffff', maxWidth: 640 },
});
