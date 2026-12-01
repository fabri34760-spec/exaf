import { Pressable } from 'react-native';
import AppIcon from '../atoms/AppIcon';
import Badge from '../atoms/Badge';
import { C } from '../../theme/colorsPerfil';

// Botón cuadrado con ícono y badge opcional
export default function IconBadgeButton({ icon, showBadge = true, onPress }) {
    return (
        <Pressable onPress={onPress} style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: C.tarjeta, alignItems: 'center', justifyContent: 'center' }}>
            <AppIcon name={icon} />
            {showBadge && <Badge />}
        </Pressable>
    );
}
