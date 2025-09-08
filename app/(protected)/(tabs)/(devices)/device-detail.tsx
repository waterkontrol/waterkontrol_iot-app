import { useGetData } from "@/src/hooks/useGetData";
import { DeviceGet } from "@/src/types/devices";
import DeviceScreen from "@/src/ui/devices/DeviceScreen";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const { data, refetch, isLoading } = useGetData<DeviceGet>(`devices/${id}`, [
    "",
  ]);

  useEffect(() => {
    refetch();
    // console.log("Refetching device data for ID:", id);
  }, [id]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.deviceName}>Cargando...</Text>
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.container}>
        <Text style={styles.deviceName}>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <DeviceScreen
        key={data.id}
        title={data.title}
        model={data.seriesType.title}
        topic={data.topic}
        serial={data.serial}
        deviceId={data.id}
        seriesType={data.seriesType}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingBottom: 16,
  },
  deviceName: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },
});
