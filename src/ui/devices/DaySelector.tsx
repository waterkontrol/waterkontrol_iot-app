import { WeekDay } from "@/src/types/schedules";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const DAYS:WeekDay[] = [
  { id: "monday", label: "L" },
  { id: "tuesday", label: "M" },
  { id: "wednesday", label: "X" },
  { id: "thursday", label: "J" },
  { id: "friday", label: "V" },
  { id: "saturday", label: "S" },
  { id: "sunday", label: "D" }
];

interface DaySelectorProps {
  selectedDays: string[];
  setSelectedDays: (days: string[]) => void;
}

export default function DaySelector({ selectedDays, setSelectedDays }: DaySelectorProps) {
  const toggleDay = (dayId:string) => {
    if (selectedDays.includes(dayId)) {
      setSelectedDays(selectedDays.filter((id) => id !== dayId));
    } else {
      setSelectedDays([...selectedDays, dayId]);
    }
  };

  return (

    <View style={styles.container}>
      {DAYS.map((day) => (
        <TouchableOpacity
          key={day.id}
          style={[
            styles.dayButton,
            selectedDays.includes(day.id) && styles.selectedDay
          ]}
          onPress={() => toggleDay(day.id)}
        >
          <Text style={[
            styles.dayText,
            selectedDays.includes(day.id) && styles.selectedDayText
          ]}>
            {day.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selectedDay: {
    backgroundColor: "#0099ff",
    borderColor: "#0099ff",
  },
  dayText: {
    fontSize: 16,
    color: "#666",
  },
  selectedDayText: {
    color: "#fff",
  },
});
