import FrameScreen from './src/screens/FrameScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Pantalla a mostrar: 'perfil' | 'frame'
const PANTALLA = 'perfil';

export default function App() {
  return PANTALLA === 'perfil' ? <ProfileScreen /> : <FrameScreen />;
}
