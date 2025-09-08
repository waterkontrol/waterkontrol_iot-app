import { useDestroy } from "@/src/hooks/useDestroy";
import { MaterialIcons } from "@expo/vector-icons";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import {
  Alert,
  Animated,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
const formattedWeekDays = [
  { id: "monday", label: "L" },
  { id: "tuesday", label: "M" },
  { id: "wednesday", label: "X" },
  { id: "thursday", label: "J" },
  { id: "friday", label: "V" },
  { id: "saturday", label: "S" },
  { id: "sunday", label: "D" },
];

interface ScheduleCardProps {
  id: string | undefined;
  weekDays: string[];
  turnOnTime: string;
  turnOffTime: string;
  refetch: () => void;
  setEditMode: (id: string | undefined) => void;
  editMode?: string | undefined;
}

const ScheduleCard = ({
  id,
  weekDays,
  turnOnTime,
  turnOffTime,
  refetch,
  setEditMode,
  editMode = undefined,
}: ScheduleCardProps) => {
  const queryClient = useQueryClient();
  const pan = useRef(new Animated.ValueXY()).current;
  const swipeThreshold = -130;

  const panResponder = PanResponder.create({
    // Enable the gesture recognizer
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,

    // Handle the gesture movement
    onPanResponderMove: (_, gestureState) => {
      // Only allow left swipe and limit the swipe distance
      if (gestureState.dx < 0) {
        const newX = Math.max(gestureState.dx, swipeThreshold);
        pan.x.setValue(newX);
      }
    },

    // Handle the gesture release
    onPanResponderRelease: (_, gestureState) => {
      pan.flattenOffset();

      // If swipe distance exceeds threshold, snap to open position
      if (gestureState.dx < swipeThreshold / 2) {
        Animated.spring(pan, {
          toValue: { x: swipeThreshold, y: 0 },
          useNativeDriver: false,
          friction: 6,
          tension: 40,
        }).start();
      } else {
        // Otherwise snap back to closed position
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
          friction: 6,
          tension: 40,
        }).start();
      }
    },

    // Handle gesture termination
    onPanResponderTerminate: () => {
      Animated.spring(pan, {
        toValue: { x: 0, y: 0 },
        useNativeDriver: false,
      }).start();
    },
  });

  // ...existing useDestroy and handleDelete...

  const handleEdit = () => {
    // Add your edit functionality here
    console.log("Edit schedule:", id);
    setEditMode(id);
  };

  // console.log("ScheduleCard", id);
  const { mutate: removeSchedule, isPending } = useDestroy(`schedules/remove`, {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules", id] });
      refetch();
    },
    onError: (error) => {
      Alert.alert("Error", "No se pudo eliminar el horario", [
        {
          text: "Reintentar",
          onPress: () => {
            queryClient.invalidateQueries({ queryKey: ["schedules"] });
            refetch();
          },
        },
        { text: "Cancelar", style: "cancel" },
      ]);
      console.error("Error removing schedule:", error);
    },
  });

  const handleDelete = () => {
    Alert.alert(
      "Eliminar horario",
      "¿Estás seguro de que quieres eliminar este horario?",
      [
        {
          text: "Eliminar",
          onPress: () => {
            removeSchedule(id);
          },
        },
        { text: "Cancelar", style: "cancel" },
      ]
    );
  };

  useEffect(() => {
    if (editMode === undefined) {
      Animated.spring(pan, {
        toValue: { x: 0, y: 0 },
        useNativeDriver: false,
      }).start();
    }
  }, [editMode, pan]);
  return (
    <View style={styles.containerOuter}>
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
          <MaterialIcons name="edit" size={18} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.trashButton} onPress={handleDelete}>
          <MaterialIcons name="delete" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
      <Animated.View
        style={[styles.container, { transform: [{ translateX: pan.x }] }]}
        {...panResponder.panHandlers}
      >
        <View key={id} style={styles.scheduleItem}>
          <View key={id} style={styles.scheduleItem}>
            <View style={styles.daysContainer}>
              {weekDays.map((day) => (
                <View key={day} style={styles.chip}>
                  <Text style={styles.chipText}>
                    {formattedWeekDays.find((d) => d.id === day)?.label}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>
                <Text style={styles.statusOn}>ON</Text>{" "}
                {new Date(`2025-01-01T${turnOnTime}`).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </Text>
              <Text style={styles.timeText}>
                <Text style={styles.statusOff}>OFF</Text>{" "}
                {new Date(`2025-01-01T${turnOffTime}`).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

export default ScheduleCard;

const styles = StyleSheet.create({
  scheduleItem: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  daysContainer: {
    flexDirection: "row",
    gap: 3,
    marginBottom: 10,
  },
  dayText: {
    marginRight: 10,
    fontSize: 16,
    color: "#666",
  },
  timeContainer: {
    borderLeftColor: "#eee",
    borderLeftWidth: 1,
    paddingLeft: 10,
  },
  timeText: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  statusOn: {
    color: "#00cc66",
    fontWeight: "bold",
  },
  statusOff: {
    color: "#ff3b30",
    fontWeight: "bold",
  },
  trashButton: {
    backgroundColor: "#ee1210",
    padding: 8,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: "center",
  },
  chip: {
    marginRight: 5,
    padding: 5,
    paddingHorizontal: 7,
    backgroundColor: "#ccf",
    borderRadius: 4,
  },
  chipText: {
    fontSize: 12,
    color: "#333",
  },

  containerOuter: {
    position: "relative",
    marginBottom: 10,
  },
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    zIndex: 1,
  },
  actionsContainer: {
    position: "absolute",
    right: 0,
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: 15,
    gap: 10,
    zIndex: 0,
  },
  editButton: {
    backgroundColor: "#2196F3",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
  },
});
