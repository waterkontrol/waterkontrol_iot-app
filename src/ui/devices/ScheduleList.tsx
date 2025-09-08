import { Schedule } from "@/src/types/schedules";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import ScheduleCard from "./schedules/ScheduleCard";

interface ScheduleProps {
  schedules: Schedule[];
  refetch: () => void;
  setEditMode: (id: string | undefined) => void; 
  editMode?: string | undefined;
}
export default function ScheduleList({
  schedules,
  refetch,
  setEditMode,
  editMode = undefined,
}: ScheduleProps) {
  // remove duplicated schedules
  const uniqueSchedules = schedules.reduce((acc: Schedule[], current) => {
    const existingSchedule = acc.find((schedule) => schedule.id === current.id);
    if (!existingSchedule) {
      acc.push(current);
    } else {
      existingSchedule.weekDays = Array.from(
        new Set([...existingSchedule.weekDays, ...current.weekDays])
      );
      existingSchedule.turnOnTime = current.turnOnTime;
      existingSchedule.turnOffTime = current.turnOffTime;
    }
    return acc;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {uniqueSchedules.length > 0
          ? "Horarios programados"
          : "No hay horarios programados"}
      </Text>
      <ScrollView style={styles.scrollView}>
        {uniqueSchedules.map((schedule) => (
          <ScheduleCard
            key={schedule.id}
            id={schedule.id}
            weekDays={schedule.weekDays}
            turnOnTime={schedule.turnOnTime}
            turnOffTime={schedule.turnOffTime}
            refetch={refetch}
            setEditMode={setEditMode}
            editMode={editMode}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  scrollView: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  scheduleItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  daysContainer: {
    flexDirection: "row",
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
});
