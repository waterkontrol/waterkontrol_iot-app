import Slider from "@react-native-community/slider";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from "react-native";
import io from "socket.io-client";
const socket = io(process.env.EXPO_PUBLIC_API_URL);

interface PumpSettingProps {
  topic?: string;
}

const PumpSetting = ({ topic }: PumpSettingProps) => {
  const [period, setPeriod] = useState<number>(0);
  const [periodSliderValue, setPeriodSliderValue] = useState<number>(1);
  const [openPercentage, setOpenPercentage] = useState<number>(1);

  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [animation] = useState(new Animated.Value(0));

  const toggleExpand = () => {
    const toValue = isExpanded ? 0 : 1;
    Animated.timing(animation, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setIsExpanded(!isExpanded);
  };

  const contentHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 300], // Adjust this value based on your content height
  });

  const handleChangePeriod = (value: number) => {
    setPeriodSliderValue(value);
    setPeriod((prevPeriod) => {
      const newPeriod =
        value >= 0 ? prevPeriod + value : Math.max(0, prevPeriod + value);
      return newPeriod;
    });
  };

  const handlePressSet = () => {
    const data = {
      topic: `${topic}/in`,
      payload: `v=${openPercentage},p=${period}`,
    };
    // Enviar datos al servidor
    socket.emit("send_data", data);
    console.log("Datos enviados:", data);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpand}>
        <Text style={styles.headerText}>Configuración de la Bomba</Text>
        <Text style={styles.expandIcon}>{isExpanded ? "▼" : "▶"}</Text>
      </TouchableOpacity>
      <Animated.View style={[styles.content, { height: contentHeight }]}>
        <View style={styles.sliderContainer}>
          <Text style={styles.sliderLabel}>Periodo</Text>
          <Slider
            style={styles.slider}
            minimumValue={-5}
            maximumValue={5}
            minimumTrackTintColor="#0099ff"
            maximumTrackTintColor="#000000"
            thumbTintColor="#0099ff"
            value={periodSliderValue}
            step={1}
            onValueChange={handleChangePeriod}
            onTouchEnd={() => {
              const newValue = Math.max(1, period + periodSliderValue);
              setPeriod(newValue);
              setPeriodSliderValue(0);
            }}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={styles.sliderValue}>{period} min</Text>
            <View style={styles.pillContainer}>
              <TouchableOpacity
                style={styles.pillButton}
                onPress={() => setPeriod(5)}
              >
                <Text style={styles.pillText}>5min</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.pillButton}
                onPress={() => setPeriod(15)}
              >
                <Text style={styles.pillText}>15min</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.pillButton}
                onPress={() => setPeriod(30)}
              >
                <Text style={styles.pillText}>30min</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.sliderContainer}>
          <Text style={styles.sliderLabel}>Porcentaje</Text>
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
          <Text style={styles.sliderValue}>{openPercentage}%</Text>
        </View>
        <TouchableOpacity
          style={styles.sliderSetbutton}
          onPress={handlePressSet}
        >
          <Text style={styles.sliderSetbuttonText}>Configurar</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default PumpSetting;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  expandIcon: {
    fontSize: 16,
    color: "#666",
  },
  content: {
    overflow: "hidden",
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
  slider: {
    width: "100%",
    height: 40,
    marginTop: 8,
  },
  sliderValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
  sliderSetbutton: {
    marginHorizontal: 16,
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
  pillContainer: {
    flexDirection: "row",
    gap: 8,
  },
  pillButton: {
    backgroundColor: "#e0e0e0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  pillText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
  },
});
