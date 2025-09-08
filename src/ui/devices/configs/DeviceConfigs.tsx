import { useGetData } from "@/src/hooks/useGetData";
import { DeviceGet } from "@/src/types/devices";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { useDestroyRegister } from "@/src/hooks/useDeleteRegister";
import { usePatchData } from "@/src/hooks/usePatchData";

const DeviceConfigs = ({ deviceId }: { deviceId: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const { data: deviceInfo, isLoading } = useGetData<DeviceGet>(
    `devices/${deviceId}`,
    ["device", deviceId]
  );

  const { mutate: deleteDevice } = useDestroyRegister(`devices/destroy`, {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["devices"] });
      Alert.alert("Correcto!", "Dispositivo eliminado correctamente");
      router.replace("/");
    },
    onError: (error) => {
      Alert.alert("Error", error.message || "Error al eliminar el dispositivo");
    },
  });

  const { mutate: editDevice } = usePatchData<DeviceGet>(`devices`, {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["device", deviceId] });
      Alert.alert("Correcto!", "Dispositivo actualizado correctamente");
    },
    onError: (error) => {
      Alert.alert(
        "Error",
        error.response.data.message || "Error al actualizar el dispositivo"
      );
    },
  });

  const handleUpdateTitle = async () => {
    if (!newTitle.trim()) {
      Alert.alert("Error", "El título no puede estar vacío");
      return;
    }

    try {
      editDevice({
        url: `devices`,
        id: deviceId,
        data: { title: newTitle },
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating device title:", error);
    }
    setNewTitle("");
    setIsEditing(false);
    queryClient.invalidateQueries({
      queryKey: ["devices", "device", deviceId],
    });
  };

  const handleDelete = () => {
    Alert.alert(
      "Eliminar dispositivo",
      "Estás seguro de que quieres eliminar este dispositivo?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Borrar",
          style: "destructive",
          onPress: async () => deleteDevice(deviceId),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <Text>Cargando...</Text>
      ) : (
        <View style={styles.content}>
          {isEditing && (
            <View style={styles.header}>
              <TouchableOpacity
                onPress={handleDelete}
                style={styles.deleteButton}
              >
                <Ionicons name="trash-outline" size={24} color="red" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleUpdateTitle}
              >
                <Text style={styles.saveButtonText}>Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setIsEditing(false);
                  setNewTitle("");
                }}
                style={styles.deleteButton}
              >
                <Ionicons name="close-outline" size={24} color="black" />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.header}>
            {isEditing ? (
              <View style={styles.editContainer}>
                <TextInput
                  style={styles.input}
                  value={newTitle}
                  onChangeText={setNewTitle}
                  placeholder={deviceInfo?.title}
                />
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setNewTitle(deviceInfo?.title || "");
                  setIsEditing(true);
                }}
                style={styles.titleContainer}
              >
                <Text style={styles.title}>{deviceInfo?.title}</Text>
                <View
                  style={{
                    backgroundColor: "#007AFF",
                    padding: 8,
                    borderRadius: 8,
                    marginLeft: 8,
                  }}
                >
                  <Text style={{ color: "white", fontWeight: "600" }}>
                    Editar
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    </View>
  );
};

export default DeviceConfigs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "white",
  },
  content: {
    gap: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  seriesText: {
    fontSize: 16,
    color: "#666",
  },
  deleteButton: {
    padding: 8,
  },
  editContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: "#007AFF",
    padding: 8,
    borderRadius: 8,
  },
  saveButtonText: {
    color: "white",
    fontWeight: "600",
  },
});
