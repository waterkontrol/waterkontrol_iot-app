import { Redirect, Stack } from "expo-router";

import React, { useContext } from "react";
import { ActivityIndicator, Platform, View } from "react-native";
import { AuthContext } from "../../src/utils/contexts/authContext";

export default function ProtectedLayout() {
  const authState = useContext(AuthContext);

  if (!authState.isReady) {
    return null;
  }
  if (!authState.isLoggedIn) {
    return <Redirect href="/login" />;
  }

  return (
    <React.Fragment>
      <Stack
        screenOptions={{
          animation: Platform.OS === "android" ? "none" : "default",
          headerBackVisible: false,
          gestureEnabled: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </React.Fragment>
  );
}
