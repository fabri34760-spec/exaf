import { View, Text } from 'react-native';
import { C } from '../../theme/colorsPerfil';

// Nombre y email del usuario
export default function UserInfo({ name, email }) {
    return (
        <View style={{ flex: 1, marginLeft: 0 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: C.texto }}>{name}</Text>
            <Text style={{ fontSize: 13, color: C.suave }}>{email}</Text>
        </View>
    );
}
