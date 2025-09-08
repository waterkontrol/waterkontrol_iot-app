import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useAuthStore } from "@/src/utils/contexts/store";
import { useRouter } from "expo-router";
import { getDevices } from "@/src/utils/devices";
import { MaterialIcons } from "@expo/vector-icons";

const NewDeviceForm = () => {
  const { getUserId } = useAuthStore();
  const [deviceName, setDeviceName] = useState("");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("");
  const [storedDevices, setStoredDevices] = useState<string[]>([]);

  const [responseMessage, setResponseMessage] = useState("");

  const router = useRouter();

  useEffect(() => {
    const fetchDevices = async () => {
      const devices = await getDevices();
      if (devices) {
        setStoredDevices(devices);
      }
    };
    fetchDevices();
  }, []);

  useEffect(() => {
    const fetchUserId = async () => {
      const id = await getUserId();
      setUserId(id || "");
    };
    fetchUserId();
  }, []);

  const handleSubmit = async () => {
    console.log("Stored Devices:", storedDevices);
    if (storedDevices.includes(deviceName)) {
      Alert.alert(
        "Error",
        "El nombre del dispositivo ya existe. Por favor, elija un nombre diferente.",
        [{ text: "OK", onPress: () => console.log("OK Pressed") }]
      );
      return;
    }
    setLoading(true);
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);

      const response = await fetch("http://192.168.4.1/add-device", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ssid: ssid,
          password: password,
          title: deviceName,
          seriesTypeId: 1,
          userId: userId,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const responseData = await response.json();
      console.log("Response Data:", responseData);
      setResponseMessage(JSON.stringify(responseData.message, null, 2));

      if (responseData.message === "invalid credentials") {
        Alert.alert(
          "Error de Conexión",
          "No se pudo conectar a la red WiFi. Por favor, verifique las credenciales.",
          [{ text: "OK", onPress: () => console.log("OK Pressed") }]
        );
        setMessage(
          "No se pudo conectar a la red WiFi. Verifique las credenciales."
        );
        setSeverity("error");
        setLoading(false);
      } else if (
        responseData.status === "error" &&
        responseData.message === "server error"
      ) {
        Alert.alert(
          "Error del Servidor",
          "Hubo un error en el servidor al procesar la solicitud. Por favor, inténtelo de nuevo más tarde.",
          [{ text: "OK", onPress: () => console.log("OK Pressed") }]
        );
        setMessage("Error del servidor al procesar la solicitud.");
        setSeverity("error");
        setLoading(false);
      } else if (responseData.status === "success") {
        setLoading(false);
        setMessage("Dispositivo agregado correctamente.");
        setSeverity("success");
        setTimeout(() => {
          router.push("/");
        }, 2000);
      }
    } catch (error) {
      Alert.alert("Error", "Hubo un error al agregar el dispositivo.", [
        { text: "OK", onPress: () => console.log("OK Pressed") },
      ]);
      setMessage("Hubo un error al agregar el dispositivo.");
      setSeverity("error");
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { opacity: loading ? 0.5 : 1 }]}>
      <View style={styles.fieldContainer}>
        <Text>Nombre del equipo</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Device Name"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="default"
          value={deviceName}
          onChangeText={setDeviceName}
        />
      </View>

      <View style={styles.fieldContainer}>
        <Text>SSID</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter SSID"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="default"
          value={ssid}
          onChangeText={setSsid}
        />
      </View>
      <View style={styles.fieldContainer}>
        <Text>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Enter Password"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="default"
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={24}
              color="#666"
            />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        disabled={loading}
        style={{
          backgroundColor: "#007BFF",
          padding: 15,
          borderRadius: 5,
          alignItems: "center",
        }}
        onPress={() => {
          if (!deviceName || !ssid || !password) {
            Alert.alert("Error", "Por favor, complete todos los campos.");
            return;
          }
          handleSubmit();
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          {loading ? "Cargando..." : "Agregar Dispositivo"}
        </Text>
      </TouchableOpacity>

      <View style={{ marginTop: 20, flexDirection: "column" }}>
        <Text>Mensaje</Text>
        <Text>{responseMessage}</Text>
      </View>
    </View>
  );
};

export default NewDeviceForm;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  fieldContainer: {
    marginBottom: 20,
    flexDirection: "column",
    width: "100%",
    gap: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    height: 48,
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    top: 12,
    padding: 4,
  },
});
