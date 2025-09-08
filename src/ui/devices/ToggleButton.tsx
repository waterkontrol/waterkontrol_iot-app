import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import io from "socket.io-client";

import { Ionicons } from "@expo/vector-icons";
import { DeviceStatus } from "./DeviceScreen";
import { DataReceived } from "@/src/types";

// Conectar al servidor Socket.IO
const socket = io(process.env.EXPO_PUBLIC_API_URL);

const ToggleButton = ({
  topic,
  deviceStatus,
}: {
  topic: string;
  deviceStatus: DeviceStatus | undefined;
}) => {
  const [toggleState, setToggleState] = useState(deviceStatus?.pump || false);
  const handlePress = () => {
    const state = {
      pump: !toggleState,
      valve: toggleState, // Assuming you want to keep the valve always true
    };

    socket.emit("send_data", {
      topic: `${topic}/in`,
      payload: JSON.stringify(state),
    });
    // setToggleState(!toggleState);
    // setState({
    //   ...state,
    //   pump: !state.pump,
    // });
    // setToggleState(!toggleState);
  };

  useEffect(() => {
    socket.on(topic, (data: DataReceived) => {
      // console.log("Data received button:", data.data);
      if (data.data.pump === undefined) {
        // console.warn("Pump state is undefined in received data");
        return;
      }
      setToggleState(data.data.pump);
    });

    return () => {
      socket.off(topic);
    };
  }, []);

  useEffect(() => {
    if (deviceStatus) {
      setToggleState(deviceStatus.pump);
    }
  }, [deviceStatus]);

  return (
    <TouchableOpacity
      style={[
        styles.controlButton,
        toggleState ? styles.controlButton : styles.controlButtonActive,
      ]}
      onPress={handlePress}
    >
      <Ionicons
        name={toggleState ? "power" : "power-outline"}
        size={24}
        color="#fff"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  controlButton: {
    backgroundColor: "#ff3b30",
    flexDirection: "row",
    padding: 15,
    borderRadius: 8,
    gap: 10,
  },
  controlButtonActive: {
    backgroundColor: "#00cc66",
  },
});

export default ToggleButton;
