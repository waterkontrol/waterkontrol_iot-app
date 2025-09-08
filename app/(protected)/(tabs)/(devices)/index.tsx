import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useGetData } from "@/src/hooks/useGetData";
import { DeviceGet } from "@/src/types/devices";
import { getDevicesAdapter } from "@/src/adapters/devices/devices.adapter";
import { io } from "socket.io-client";
import DeviceCard from "@/src/ui/devices/DeviceCard";
import DevicesListSkeleton from "@/src/ui/devices/DevicesListSkeleton";
import { storeDevices } from "@/src/utils/devices";

const socket = io(process.env.EXPO_PUBLIC_API_URL);

export default function HomeScreen() {
  const router = useRouter();
  const {
    data: devices,
    refetch,
    isLoading,
  } = useGetData<DeviceGet[]>(`devices/user`, ["devices"]);
  const devicesList = devices ? getDevicesAdapter(devices) : [];

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Conectado al socket:", socket.id);
    });

    socket.on("new-device", (data) => {
      console.log(data.message);
      refetch(); // Aquí actualizamos la lista de dispositivos
    });

    return () => {
      socket.off("connect");
      socket.off("new-device");
    };
  }, []);

  useEffect(() => {
    refetch();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => refetch()}>
          <Ionicons name="refresh" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => {
            router.navigate("/adddevice");
          }}
        >
          <Ionicons name="add" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>MIS DISPOSITIVOS</Text>

      {isLoading ? (
        <DevicesListSkeleton />
      ) : (
        <ScrollView style={styles.devicesContainer}>
          <View style={styles.devicesGrid}>
            {devicesList &&
              devicesList.map((device, index) => (
                <DeviceCard key={index} device={device} />
              ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#f0f0f0",
  },
  iconButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
  devicesContainer: {
    flex: 1,
    padding: 16,
  },
  devicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  deviceCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    width: 100,
    height: 100,
    justifyContent: "center",
    shadowColor: "#000",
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
    color: "#333",
    fontWeight: "500",
  },
});
