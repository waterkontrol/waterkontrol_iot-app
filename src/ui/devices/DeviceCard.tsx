import { FC } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DeviceGet } from '@/src/types/devices';

interface DeviceCardProps {
    device: DeviceGet;
}

export const DeviceCard: FC<DeviceCardProps> = ({ device }) => (
    <Link
        href={{
            pathname: "/(protected)/(tabs)/(devices)/device-detail",
            params: { id: device.id },
        }}
        asChild
    >
        <TouchableOpacity style={styles.deviceCard}>
            <View style={styles.deviceIcon}>
                <MaterialCommunityIcons name="chip" size={24} color="#333" />
            </View>
            <Text style={styles.deviceId}>{device.title}</Text>
        </TouchableOpacity>
    </Link>
);

const styles = StyleSheet.create({
    deviceCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        width: 100,
        height: 100,
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    deviceIcon: {
        marginBottom: 8,
    },
    deviceId: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
});

export default DeviceCard;