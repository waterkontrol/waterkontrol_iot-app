import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import io from "socket.io-client";
const socket = io(process.env.EXPO_PUBLIC_API_URL);

interface LevelSettingProps {
  topic?: string;
  sourceType?: string;
}

export const LevelSetting: React.FC<LevelSettingProps> = ({
  topic,
  sourceType,
}) => {
  const [openPercentage, setOpenPercentage] = useState(10);

  const handlePressSet = () => {
    const data = {
      topic: `${topic}/in`,
      payload: (() => {
        switch (sourceType) {
          case "level":
            return { level: openPercentage };
          case "temperature":
            return { temperature: openPercentage };
          case "valvea":
            return { valvea: openPercentage };
          default:
            return { valve: openPercentage };
        }
      })(),
    };
    // Enviar datos al servidor
    socket.emit("send_data", data);
    console.log("Datos enviados:", data);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          Configuración de
          {(() => {
            switch (sourceType) {
              case "level":
                return " dddnivel del tanque";
              case "temperature":
                return "temperatura";
              case "valvea":
                return "apertura de válvula";
              default:
                return "apertura";
            }
          })()}
        </Text>
      </View>
      <View style={styles.sliderContainer}>
        <Text style={styles.sliderLabel}>
          {(() => {
            switch (sourceType) {
              case "level":
                return "Nivel del tanque:";
              case "temperature":
                return "Temperatura:";
              case "valvea":
                return "Apertura de válvula:";
              default:
                return "Apertura:";
            }
          })()}
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          minimumTrackTintColor="#0099ff"
          maximumTrackTintColor="#000000"
          thumbTintColor="#0099ff"
          value={openPercentage}
          step={1}
          onValueChange={(value) => setOpenPercentage(value)}
        />
        <Text style={styles.sliderValue}>
          {(() => {
            switch (sourceType) {
              case "level":
                return `Nivel: ${openPercentage}%`;
              case "temperature":
                return `Temperatura: ${openPercentage}°C`;
              case "valvea":
                return `Apertura de válvula: ${openPercentage}%`;
              default:
                return `Apertura: ${openPercentage}%`;
            }
          })()}
        </Text>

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

export default LevelSetting;
