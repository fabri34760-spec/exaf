import { View } from 'react-native';
import UserInfo from '../molecules/UserInfo';
import IconBadgeButton from '../molecules/IconBadgeButton';

// Encabezado con avatar, datos y notificaciones
export default function ProfileHeader({ user }) {
    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <UserInfo name={user.nombre} email={user.email} />
            <IconBadgeButton icon="notifications-outline" showBadge={false} />
        </View>
    );
}
