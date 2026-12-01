import { View } from 'react-native';
import MenuRow from '../molecules/MenuRow';
import { C } from '../../theme/colorsPerfil';

// Tarjeta que agrupa filas de menú
export default function MenuCard({ items, bold = false }) {
    return (
        <View style={{ backgroundColor: C.tarjeta, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 4, marginBottom: 16 }}>
            {items.map((it) => (
                <MenuRow key={it.label} icon={it.icon} label={it.label} right={it.right} bold={bold} />
            ))}
        </View>
    );
}
