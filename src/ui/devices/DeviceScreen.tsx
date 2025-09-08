import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ToggleButton from "./ToggleButton";
import DeviceScreenBody from "./DeviceScreenBody";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SeriesTypeGet } from "@/src/types/series";
import { useGetData } from "@/src/hooks/useGetData";
import { DeviceGet } from "@/src/types/devices";
import { useEffect } from "react";

interface DetailsScreenProps {
  title: string;
  model: string;
  topic: string;
  deviceId?: string;
  serial: string;
  seriesType: SeriesTypeGet; // Adjust type as needed
}

export interface DeviceStatus {
  pressure: number;
  valve: boolean;
  valvea: number;
  temperature: number;
  temperature2: number;
  caudal: number;
  liters: number;
  area: number;
  level: number;
  pump: boolean;
  ingreso: boolean;
}

export default function DeviceScreen({
  title,
  model,
  topic,
  deviceId,
  serial,
  seriesType,
}: DetailsScreenProps) {
  const router = useRouter();
  console.log("Series Type:", seriesType);
  const {
    data: deviceStatus,
    isLoading,
    refetch,
  } = useGetData<DeviceStatus>(
    `device-status/${deviceId}`,
    ["device-status"],
    0 // Cache for 24 hours
  );

  useEffect(() => {
    refetch();
  }, [deviceId]);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          { flexDirection: "row", justifyContent: "space-between" },
        ]}
      >
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{model}</Text>
          <Text style={styles.topicLabel}>{serial}</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() =>
            router.push({
              pathname: "/(protected)/(tabs)/(devices)/device-config",
              params: { id: deviceId ?? "" },
            })
          }
        >
          <MaterialIcons name="settings" size={24} />
        </TouchableOpacity>
        {(seriesType.pump || seriesType.valve) && (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() =>
              router.push({
                pathname: "/(protected)/(tabs)/(devices)/schedule",
                params: { id: deviceId ?? "" },
              })
            }
          >
            <MaterialIcons name="schedule" size={24} />
          </TouchableOpacity>
        )}
        {(seriesType.pump || seriesType.valve) && (
          <ToggleButton topic={topic} deviceStatus={deviceStatus} />
        )}
      </View>
      <ScrollView>
        {1 && (
          <DeviceScreenBody
            topic={topic}
            seriesType={seriesType}
            deviceStatus={deviceStatus}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },

  iconButton: {
    backgroundColor: "#cdcdcd",
    borderRadius: 50,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    marginLeft: 10,
  },
  topicLabel: {
    fontSize: 14,
    color: "#aaaa",
    marginTop: 5,
  },
});
