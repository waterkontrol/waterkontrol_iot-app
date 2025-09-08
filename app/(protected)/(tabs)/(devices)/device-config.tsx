import { StyleSheet, Text, View } from "react-native";
import React from "react";
import DeviceConfigs from "@/src/ui/devices/configs/DeviceConfigs";
import { useLocalSearchParams } from "expo-router";

const DeviceConfigScreen = () => {
  const { id } = useLocalSearchParams();
  return <DeviceConfigs deviceId={id as string} />;
};

export default DeviceConfigScreen;

const styles = StyleSheet.create({});
