import { View, Pressable } from 'react-native';
import AppIcon from '../atoms/AppIcon';
import { C } from '../../theme/colorsPerfil';

// Barra inferior de pestañas
export default function BottomTabBar({ tabs, active, onChange }) {
    return (
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 14, backgroundColor: C.tarjeta, borderTopWidth: 1, borderTopColor: C.borde }}>
            {tabs.map((t) => (
                <Pressable key={t} onPress={() => onChange?.(t)}>
                    <AppIcon name={t} size={26} color={t === active ? C.activo : C.inactivo} />
                </Pressable>
            ))}
        </View>
    );
}
