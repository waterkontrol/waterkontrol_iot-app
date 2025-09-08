import { useColorScheme } from "@/hooks/useColorScheme";
import { AxiosInterceptor } from "@/src/api/axios.interceptors";
import { AuthProvider } from "@/src/utils/contexts/authContext";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { Image, View, StyleSheet } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    AxiosInterceptor();
  }, []);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryClientProvider client={new QueryClient()}>
      <AuthProvider>
        <View style={styles.container}>
          <View style={styles.headerContainer}>
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logo}
            />
          </View>
          <View style={styles.content}>
            <Stack>
              <Stack.Screen
                name="(protected)"
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="login"
                options={{
                  headerShown: false,
                  gestureEnabled: false,
                  headerBackVisible: false,
                  animation: "none",
                }}
              />
            </Stack>
          </View>
          <StatusBar
            style="auto"
            backgroundColor="rgb(242, 242, 242)"
            translucent={true}
          />
        </View>
      </AuthProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(242, 242, 242)",
    paddingTop: 60,
  },
  headerContainer: {
    height: 60,
    backgroundColor: "rgb(242, 242, 242)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 20,
    marginBottom: 30,
    paddingHorizontal: 16,
    zIndex: 1,
  },
  content: {
    flex: 1,
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },
});
