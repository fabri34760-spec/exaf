import { View } from 'react-native';
import { C } from '../../theme/colorsPerfil';

export default function Badge({ size = 10, color = C.rojo }) {
    return <View style={{ position: 'absolute', top: 6, right: 6, width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />;
}