import { View, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ProfileHeader from '../components/organisms/ProfileHeader';
import MenuCard from '../components/organisms/MenuCard';
import BottomTabBar from '../components/organisms/BottomTabBar';
import PillButton from '../components/atoms/PillButton';
import { C } from '../theme/colorsPerfil';

// Datos de la pantalla
const data = {
    user: { nombre: 'Sadek Hossen', email: 'sadekbranding@gmail.com' },
    cuenta: [{ icon: 'person-circle-outline', label: 'Account setting', right: 'create-outline' }],
    opciones: [
        { icon: 'language-outline', label: 'Language' },
        { icon: 'chatbubble-ellipses-outline', label: 'Feedback' },
        { icon: 'star-outline', label: 'Rate us' },
        { icon: 'cloud-download-outline', label: 'New Version' },
    ],
    tabs: ['home-outline', 'calendar-outline', 'person'],
};

export default function ProfileScreen() {
    return (
        <View style={{ flex: 1, backgroundColor: C.fondo }}>
            <StatusBar style="dark" />
            <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
                <ProfileHeader user={data.user} />
                <MenuCard items={data.cuenta} bold />
                <MenuCard items={data.opciones} />
                <View style={{ marginTop: 8 }}>
                    <PillButton title="Logout" />
                </View>
            </ScrollView>
            <BottomTabBar tabs={data.tabs} active="person" />
        </View>
    );
}
