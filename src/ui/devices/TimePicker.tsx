import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import DateTimePicker from '@react-native-community/datetimepicker';
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform } from "react-native";

interface TimePickerProps {
  startTime: string;
  endTime: string;
  setStartTime: (time: string) => void;
  setEndTime: (time: string) => void;
  isPending: boolean;
  // handleAddSchedule: () => void;
}

export default function TimePicker({
  startTime,
  endTime,
  setStartTime,
  setEndTime,
  isPending,
  // handleAddSchedule,
}: TimePickerProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [startEndTimePicker, setStartEndTimePicker] = useState(0);

  const onChangeTime = (event: DateTimePickerEvent, date?: Date) => {
    console.log("onChangeTime", event, date);
    // setShowPicker(Platform.OS === "ios");
    if (event.type === "dismissed") {
      setShowPicker(false);
      return;
    }
    if (date) {
      const selectedTime = date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setShowPicker(false);
      if (startEndTimePicker === 0) {
        setStartTime(selectedTime);
      } else {
        setEndTime(selectedTime);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <View style={styles.timeColumn}>
          <Text style={styles.label}>Hora de inicio:</Text>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => {
              setStartEndTimePicker(0);
              setShowPicker(true);
            }}
          >
            <Text style={styles.timeText}>
              {new Date(`2025-01-01T${startTime}`).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.timeColumn}>
          <Text style={styles.label}>Hora de fin:</Text>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => {
              setStartEndTimePicker(1);
              setShowPicker(true);
            }}
          >
            <Text style={styles.timeText}>
              {new Date(`2025-01-01T${endTime}`).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </Text>
          </TouchableOpacity>
        </View>

      </View>
      {showPicker && (
        <View style={styles.timePicker}>
          <Text>
            {startEndTimePicker == 0 ? "Hora de inicio" : "Hora de fin"}
          </Text>
          {Platform.OS === "ios" || Platform.OS === "android" ? (
            <DateTimePicker
              themeVariant="light"
              value={
                new Date(
                  `2025-01-01T${startEndTimePicker === 0 ? startTime : endTime}`
                )
              }
              mode="time"
              is24Hour={true}
              minuteInterval={1}
              display="spinner"
              onChange={onChangeTime}
            />
          ) : (
            <input
              type="time"
              onBlur={(e) => {
                e.target.blur();
                setShowPicker(true);
              }}
              onChange={(e) => {
                const selectedTime = e.target.value;
                if (startEndTimePicker === 0) {
                  setStartTime(selectedTime);
                } else {
                  setEndTime(selectedTime);
                }
              }}
              // onChange={(e) => {
              //   onChangeTime(
              //     onChangeTime as unknown as DateTimePickerEvent,
              //   );
              // }}
              // value={
              //   startEndTimePicker === 0 ? startTime : endTime
              // }
              style={{
                fontSize: 16,
                padding: 8,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: "#ddd",
                marginTop: 8,
              }}
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
  },
  rowContainer: {
    flexDirection: "row",
    gap: 20,
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingRight: 10,
  },
  timeColumn: {
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: "#333",
  },
  timeButton: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    minWidth: 100,
    alignItems: "center",
  },
  timeText: {
    fontSize: 16,
    color: "#333",
  },
  timePicker: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 20,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addButton: {
    backgroundColor: "#0099ff",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
