import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import Slider from "@react-native-community/slider";
import io from "socket.io-client";
const socket = io(process.env.EXPO_PUBLIC_API_URL);

interface TemperatureSettingProps {
  topic?: string;
  sourceType?: string;
}

export const TemperatureSetting: React.FC<TemperatureSettingProps> = ({
  topic,
  sourceType,
}) => {
  const [tempaAlta, setTempaAlta] = useState("");
  const [tempaBaja, setTempaBaja] = useState("");

  const handlePressSet = () => {
    const data = {
      topic: `${topic}/in`,
      payload: { tempHigh: tempaAlta, tempLow: tempaBaja },
    };
    // Enviar datos al servidor
    socket.emit("send_data", data);
    console.log("Datos enviados:", data);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Configuración de Temperatura</Text>
      </View>
      <View>
        <View style={styles.sliderContainer}>
          <Text style={styles.sliderLabel}>Temperatura alta:</Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            minimumTrackTintColor="#0099ff"
            maximumTrackTintColor="#000000"
            thumbTintColor="#0099ff"
            value={parseFloat(tempaAlta) || 0}
            onValueChange={(value) => setTempaAlta(value.toString())}
            step={1}
          />

          <Text style={styles.sliderValue}>{tempaAlta}</Text>
        </View>
        <View style={styles.sliderContainer}>
          <Text style={styles.sliderLabel}>Temperatura baja:</Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            minimumTrackTintColor="#0099ff"
            maximumTrackTintColor="#000000"
            thumbTintColor="#0099ff"
            value={parseFloat(tempaBaja) || 0}
            onValueChange={(value) => setTempaBaja(value.toString())}
            step={1}
          />

          <Text style={styles.sliderValue}>{tempaBaja}</Text>
        </View>
        <TouchableOpacity
          style={styles.sliderSetbutton}
          onPress={handlePressSet}
        >
          <Text style={styles.sliderSetbuttonText}>Configurar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  sliderContainer: {
    padding: 16,
    width: "100%",
  },
  header: {
    flexDirection: "row",
    backgroundColor: "#f5f5f5",
    padding: 16,
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sliderLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  sliderValue: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 8,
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
});

export default TemperatureSetting;
