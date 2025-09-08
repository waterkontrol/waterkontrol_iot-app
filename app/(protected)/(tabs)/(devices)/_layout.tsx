import { Stack } from "expo-router";

export default function HomeRootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade_from_bottom",
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen
        name="adddevice"
        options={{
          presentation: "modal",
          headerShown: true,
          headerTitle: "Agregar Dispositivo",
          gestureEnabled: true,
          animation: "slide_from_bottom",
        }}
      />
      <Stack.Screen
        name="device-detail"
        options={{
          headerShown: true,
          headerTitle: "Detalles del Dispositivo",
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />
      <Stack.Screen
        name="schedule"
        options={{
          headerShown: true,
          headerTitle: "Programación",
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="device-config"
        options={{
          headerShown: true,
          headerTitle: "Configuración del Dispositivo",
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="level-settings"
        options={{
          headerShown: true,
          headerTitle: "Configuración de umbral",
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="innactive-user"
        options={{
          headerShown: false,
          gestureEnabled: false,
          animation: "fade",
        }}
      />
    </Stack>
  );
}
