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

interface LevelSettingsProps {
  topic?: string;
  sourceType?: string;
}

export const LevelSettings: React.FC<LevelSettingsProps> = ({
  topic,
  sourceType,
}) => {
  const [openPercentage, setOpenPercentage] = useState(10);
  const [height, setHeight] = useState("");
  const [baseArea, setBaseArea] = useState("");

  const handlePressSet = () => {
    const data = {
      topic: `${topic}/in`,
      payload: { configLevel: openPercentage },
    };
    socket.emit("send_data", data);
    console.log("Datos enviados:", data);
  };

  const handleSaveTankData = () => {
    const data = {
      topic: `${topic}/in`,
      payload: { height, baseArea },
    };
    socket.emit("send_data", data);
    console.log("Datos del tanque enviados:", data);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Nivel de Seguridad</Text>
        <View style={styles.sliderContainer}>
          <Text style={styles.sliderValue}>Nivel: {openPercentage}%</Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            value={openPercentage}
            step={1}
            onValueChange={setOpenPercentage}
            minimumTrackTintColor="#0099ff"
            maximumTrackTintColor="#e0e0e0"
            thumbTintColor="#0099ff"
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={handlePressSet}>
          <Text style={styles.buttonText}>Guardar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Volumen Del Tanque</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Altura:</Text>
          <TextInput
            style={styles.input}
            placeholder="300 cm"
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Area de Base:</Text>
          <TextInput
            style={styles.input}
            placeholder="150 cm²"
            value={baseArea}
            onChangeText={setBaseArea}
            keyboardType="numeric"
          />
        </View>
        {height.length > 0 && baseArea.length > 0 && (
          <TouchableOpacity style={styles.button} onPress={handleSaveTankData}>
            <Text style={styles.buttonText}>Guardar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    color: "#333",
  },
  sliderContainer: {
    marginBottom: 16,
  },
  sliderValue: {
    fontSize: 16,
    marginBottom: 8,
    color: "#666",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 8,
    color: "#666",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#0099ff",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default LevelSettings;
