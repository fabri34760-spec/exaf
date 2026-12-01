import { Pressable, Text } from 'react-native';
import AppIcon from '../atoms/AppIcon';
import { C } from '../../theme/colorsPerfil';

// Fila de menú: ícono, texto e ícono derecho
export default function MenuRow({ icon, label, right = 'chevron-forward', bold = false, onPress }) {
    return (
        <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14 }}>
            <AppIcon name={icon} />
            <Text style={{ flex: 1, marginLeft: 12, fontSize: 15, color: C.texto, fontWeight: bold ? 'bold' : 'normal' }}>{label}</Text>
            <AppIcon name={right} size={20} color={C.suave} />
        </Pressable>
    );
}
