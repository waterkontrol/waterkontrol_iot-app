import ProfileScreen from "@/src/ui/users/ProfileScreen";
import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";

const user = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ProfileScreen />
    </SafeAreaView>
  );
};

export default user;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
