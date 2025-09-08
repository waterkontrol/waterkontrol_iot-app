import { SeriesTypeGet } from "@/src/types/series";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import io from "socket.io-client";
import { DeviceStatus } from "./DeviceScreen";
import { StatusIndicator } from "./StatusIndicator";
import { DataReceived } from "@/src/types";
const socket = io(process.env.EXPO_PUBLIC_API_URL);

interface DeviceScreenBodyProps {
  topic: string;
  seriesType: SeriesTypeGet;
  deviceStatus?: DeviceStatus;
}

export default function DeviceScreenBody({
  topic,
  seriesType,
  deviceStatus,
}: DeviceScreenBodyProps) {
  // console.log("Device Status ingreso:", deviceStatus?.ingreso);
  console.log("Device Status:", deviceStatus);
  const router = useRouter();
  const [deviceData, setDeviceData] = useState<DataReceived>();
  const [expectTopic, setExpectedTopic] = useState<string>(topic);
  const [pumpStatus, setPumpStatus] = useState<boolean>(
    deviceStatus?.pump || false
  );
  const [levelState, setLevelState] = useState<number>(0);
  const [temperature, setTemperature] = useState<number>(0);
  const [temperature1, setTemperature1] = useState<number>(0);
  const [ingresoIn, setIngresoIn] = useState<boolean>(deviceStatus?.ingreso || false);
  const [pressure, setPressure] = useState<boolean>(false);
  const [caudal, setCaudal] = useState<number>(0);

  const topicParts = topic?.split("/");
  const topicPrefix = topicParts?.slice(0, 2).join("/") || "";
  useEffect(() => {
    socket.on(topicPrefix, (data: DataReceived) => {
      console.log("Data received:", data.data);
      data.data.level && setLevelState(data.data.level);
      data.data.temperature && setTemperature(data.data.temperature);
      data.data.temperature1 && setTemperature1(data.data.temperature1);
      if (data.data.ingreso !== undefined) {
        setIngresoIn(data.data.ingreso);
      }
      if (data.data.pump === undefined) {
        // console.warn("Pump state is undefined in received data");
        // return;
      }
      if (data.data.pressure !== undefined) {
        setPressure(data.data.pressure);
      }
      if (data.data.caudal !== undefined) {
        setCaudal(data.data.caudal);
        console.log("Caudal state updated:", data.data.caudal);
      }
      if (data.data.pump !== undefined) setPumpStatus(data.data.pump);
      // if (
      //   data?.topic.split("/")[0] + "/" + data?.topic?.split("/")[1] !==
      //   expectTopic
      // )
      //   return;
      // setDeviceData(data);
    });

    return () => {
      socket.off(topicPrefix);
    };
  }, []);

  useEffect(() => {
    if (deviceStatus) {
      setPumpStatus(deviceStatus.pump);
      setIngresoIn(deviceStatus.ingreso);
      setCaudal(deviceStatus.caudal);
      setLevelState(deviceStatus.level);
      setTemperature(deviceStatus.temperature);
      setTemperature1(deviceStatus.temperature2);
    }
  }, [deviceStatus]);

  useEffect(() => {
    topic && setExpectedTopic(topic);
  }, [topic]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "column" }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <StatusIndicator
                type="boolean"
                label="Bomba"
                value={pumpStatus}
                activeText="Encendida"
                inactiveText="Apagada"
                notUsed={!seriesType.pump}
              />
              <StatusIndicator
                type="boolean"
                label="Válvula"
                value={!pumpStatus}
                activeText="Abierta"
                inactiveText="Cerrada"
                notUsed={!seriesType.valve}
              />
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <StatusIndicator
                type="boolean"
                label="Presión"
                value={pressure}
                activeText="SI"
                inactiveText="NO"
                notUsed={!seriesType.pressure}
              />
              <StatusIndicator
                type="boolean"
                label="Ingreso Agua"
                value={ingresoIn}
                activeText="SI"
                inactiveText="NO"
                notUsed={!seriesType.ingreso}
              />

              {/* <StatusIndicator
                type="numeric"
                label="VÁLVULA Analoga"
                value={deviceData?.data.valvea || 0}
                unit="%"
              /> */}
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <StatusIndicator
                type="numeric"
                label="Presión A"
                value={deviceData?.data.presurea || 0}
                unit="PSI"
                notUsed={!seriesType.pressurea}
              />
              <StatusIndicator
                type="numeric"
                label="Caudal"
                value={caudal || 0}
                unit="L/min"
                notUsed={!seriesType.caudal}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.tankContainer}>
              <View style={styles.tankInfo}>
                <Text style={styles.tankLabel}>Litros Disponibles</Text>
                {seriesType.level ? (
                  <Text style={styles.tankValue}>
                    0 L
                  </Text>
                ) : (
                  <Text style={styles.tankValue}>---</Text>
                )}

                {/* <Text style={styles.tankLabel}>Tiempo De Llenado</Text>
                <Text style={styles.tankValue}>120 Min</Text> */}

                <Text style={styles.tankLabel}>Caudal</Text>
                {/* <Text style={styles.tankValue}>{caudal} L/Min</Text> */}
                <Text style={styles.tankValue}>
                  {/* {caudal ? caudal.toFixed(2) : "0.00"} L/Min */}
                  {seriesType.level ? `${caudal.toFixed(2)} L/Min` : "---"}
                </Text>

                {seriesType.level && (
                  <TouchableOpacity
                    onPress={() => {
                      router.navigate({
                        pathname:
                          "/(protected)/(tabs)/(devices)/level-settings",
                        params: { topic, sourceType: "level" },
                      });
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <Text style={{ color: "#666", fontSize: 16 }}>
                        Configuración
                      </Text>
                      <MaterialIcons name="settings" size={24} color="#666" />
                    </View>
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.tankVisual}>
                <Text>Nivel</Text>
                <View style={styles.levelBar}>
                  <View
                    style={[styles.levelFill, { height: `${levelState}%` }]}
                  />
                </View>
                {/* <Text style={styles.levelPercentage}>{levelState}%</Text> */}
                {seriesType.level ? (
                  <Text style={styles.levelPercentage}>{levelState}%</Text>
                ) : (
                  <Text style={styles.levelPercentage}>---</Text>
                )}
              </View>
            </View>
            <View style={styles.divider} />

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <StatusIndicator
                type="numeric"
                label="Temperatura"
                value={temperature || 0}
                unit="°C"
                notUsed={!seriesType.temperature}
              />
              <StatusIndicator
                type="numeric"
                label="Temperatura 1"
                value={temperature1 || 0}
                unit="°C"
                notUsed={!seriesType.temperature}
              />
            </View>
          </View>
        </View>

        {/* {seriesType.valvea && (
          <View style={styles.pumpSection}>
            <View style={{ marginTop: 20, alignItems: "flex-end" }}>
              <TouchableOpacity
                onPress={() => {
                  router.navigate({
                    pathname: "/(protected)/(tabs)/(devices)/level-settings",
                    params: { topic, sourceType: "valvea" },
                  });
                }}
              >
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <Text style={{ color: "#666", fontSize: 16 }}>
                    Configuración de la válvula
                  </Text>
                  <MaterialIcons name="settings" size={24} color="#666" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )} */}

        {seriesType.temperature && (
          <View style={styles.pumpSection}>
            <View style={{ marginTop: 20, alignItems: "flex-end" }}>
              <TouchableOpacity
                onPress={() => {
                  router.navigate({
                    pathname: "/(protected)/(tabs)/(devices)/level-settings",
                    params: { topic, sourceType: "temperature" },
                  });
                }}
              >
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <Text style={{ color: "#666", fontSize: 16 }}>
                    Configuración de la temperatura
                  </Text>
                  <MaterialIcons name="settings" size={24} color="#666" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingBottom: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  card: {
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 16, // Change margin to only horizontal
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusSection: {
    flexDirection: "column",
    justifyContent: "space-between",
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  value: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 20,
  },
  pumpSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  levelContainer: {
    alignItems: "center",
  },
  levelTitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  levelBar: {
    width: 30,
    height: 120,
    backgroundColor: "#f5f5f5",
    borderRadius: 15,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  levelFill: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#0099ff",
  },
  levelPercentage: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
  },
  pumpInfo: {
    flex: 1,
    marginLeft: 30,
  },
  pumpText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  pumpStatus: {
    marginTop: 8,
    gap: 16,
  },
  pumpLabel: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  statusIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
    marginRight: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  redDot: {
    backgroundColor: "#ff3b30",
  },
  greenDot: {
    backgroundColor: "#4cd964",
  },
  slider: {
    width: "100%",
    height: 40,
    marginTop: 8,
  },
  sliderContainer: {
    flexDirection: "column",
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sliderLabel: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  sliderValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
  sliderSetbutton: {
    backgroundColor: "#0099ff",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  sliderSetbuttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  fieldContainer: {
    marginBottom: 20,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  openDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4a90e2",
  },
  closedDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#252525",
  },
  tankContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  tankInfo: {
    flex: 1,
    marginRight: 20,
  },
  tankTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  tankValue: {
    fontSize: 14,
    marginBottom: 12,
  },
  tankLabel: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#666",
  },
  tankVisual: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
