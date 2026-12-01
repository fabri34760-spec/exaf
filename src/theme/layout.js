import { Platform, StatusBar } from 'react-native';

// Espacio para las barras del sistema
export const layout = {
  safeTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 50,
  safeBottom: Platform.OS === 'ios' ? 24 : 8,
};
