import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import LevelSettings from "@/src/ui/devices/LevelSettings";
import TemperatureSetting from "@/src/ui/devices/TemperatureSetting";

const LeveSettingsPage = () => {
  const { topic, sourceType } = useLocalSearchParams() as {
    topic?: string;
    sourceType?: string;
  };

  const renderSettingComponent = () => {
    switch (sourceType) {
      case "temperature":
        return <TemperatureSetting topic={topic} sourceType={sourceType} />;
      case "tank":
      case "level":
      default:
        return <LevelSettings topic={topic} sourceType={sourceType} />;
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ flex: 1 }}>{renderSettingComponent()}</View>
    </View>
  );
};

export default LeveSettingsPage;

const styles = StyleSheet.create({});
