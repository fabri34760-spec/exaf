import { Ionicons } from '@expo/vector-icons';
import { C } from '../../theme/colorsPerfil';

export default function AppIcon({ name, size = 22, color = C.icono }) {
    return <Ionicons name={name} size={size} color={color} />;
}