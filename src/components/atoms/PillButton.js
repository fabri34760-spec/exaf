import { Pressable, Text } from 'react-native';
import { C } from '../../theme/colorsPerfil';

// Botón tipo píldora centrado
export default function PillButton({ title, color = C.logout, onPress }) {
    return (
        <Pressable onPress={onPress} style={{ backgroundColor: color, paddingVertical: 12, paddingHorizontal: 40, borderRadius: 30, alignSelf: 'center' }}>
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>{title}</Text>
        </Pressable>
    );
}
