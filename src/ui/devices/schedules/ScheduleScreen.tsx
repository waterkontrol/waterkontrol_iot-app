import { useGetData } from "@/src/hooks/useGetData";
import { usePostData } from "@/src/hooks/usePostData";
import { Schedule, ScheduleDTO } from "@/src/types/schedules";
import { useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, TouchableOpacity, View, Text } from "react-native";
import DaySelector from "../DaySelector";
import ScheduleList from "../ScheduleList";
import TimePicker from "../TimePicker";
import ScheduleListSkeleton from "./ScheduleListSkeleton";
import { usePatchData } from "@/src/hooks/usePatchData";

export const ScheduleScreen = ({ deviceId }: { deviceId: string }) => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [dbSchedules, setDbSchedules] = useState<Schedule[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [startTime, setStartTime] = useState("7:00");
  const [endTime, setEndTime] = useState("8:00");
  const [editMode, setEditMode] = useState<string | undefined>(undefined);
  const [scheduleIdToEdit, setScheduleIdToEdit] = useState<string | undefined>(
    undefined
  );

  // Fetch existing schedules from the server
  const {
    data: fetchedSchedules,
    refetch,
    isLoading,
  } = useGetData<Schedule[]>(`schedules/device/${deviceId}`, [
    "schedules",
    deviceId,
  ]);
  useEffect(() => {
    if (fetchedSchedules) {
      const formattedSchedules = fetchedSchedules.map((schedule) => ({
        id: schedule.id,
        weekDays: schedule.weekDays,
        turnOnTime: schedule.turnOnTime,
        turnOffTime: schedule.turnOffTime,
      }));
      setDbSchedules(formattedSchedules);
      setSchedules(formattedSchedules);
    }
  }, [fetchedSchedules]);

  useEffect(() => {
    refetch();
  }, [deviceId]);

  const queryClient = useQueryClient();

  const { mutate: addSchedule, isPending } = usePostData<ScheduleDTO>(
    `schedules/device/${deviceId}/add`,
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["schedules", deviceId] });
        setSelectedDays([]);
        setStartTime("7:00");
        setEndTime("8:00");
      },
      onError: (error) => {
        Alert.alert(
          "Error",
          error.response.data.message || "No se pudo agregar el horario"
        );
      },
    }
  );

  const { mutate: updateSchedule, isPending: isUpdating } =
    usePatchData<Schedule>(`schedules`, {
      onSuccess: () => {
        setSelectedDays([]);
        setStartTime("7:00");
        setEndTime("8:00");
        Alert.alert("Correcto!", "Horario actualizado correctamente");
        setEditMode(undefined);
        setScheduleIdToEdit(undefined);
        refetch();
        queryClient.invalidateQueries({ queryKey: ["schedules", deviceId] });
      },
      onError: (error) => {
        Alert.alert(
          "Error",
          error.response.data.message || "No se pudo actualizar el horario"
        );
      },
    });

  const handleAddSchedule = () => {
    if (selectedDays.length === 0) {
      Alert.alert("Error", "Por favor, selecciona al menos un día.");
      return;
    }
    if (!startTime || !endTime) {
      Alert.alert("Error", "Por favor, selecciona una hora de inicio y fin.");
      return;
    }
    if (startTime >= endTime) {
      Alert.alert(
        "Error",
        "La hora de inicio debe ser menor que la hora de fin."
      );
      return;
    }

    const allSchedules = [...schedules, ...dbSchedules];
    // console.log("allSchedules", allSchedules);
    // Check if any selected day already has a schedule and if the new time is within its range
    const hasConflictingSchedule = selectedDays.some((selectedDay) => {
      return allSchedules.some((schedule) => {
        // If this schedule includes the selected day
        if (schedule.weekDays.includes(selectedDay)) {
          console.log(
            `Schedule for ${selectedDay}: ${schedule.turnOnTime} - ${schedule.turnOffTime}`
          );
          const existingStart = new Date(`2025-01-01T${schedule.turnOnTime}`);
          const existingEnd = new Date(`2025-01-01T${schedule.turnOffTime}`);
          const newStart = new Date(`2025-01-01T${startTime}`);
          const newEnd = new Date(`2025-01-01T${endTime}`);
          console.log(
            `Comparando: ${existingStart} - ${existingEnd} con ${newStart} - ${newEnd}`
          );

          // Check if new schedule overlaps with existing schedule
          return !(newEnd <= existingStart || newStart >= existingEnd);
        }
        return false;
      });
    });

    if (hasConflictingSchedule) {
      Alert.alert(
        "Error",
        "El nuevo horario debe estar fuera del rango de los horarios existentes para los días seleccionados."
      );
      return;
    }

    const newSchedule: Schedule = {
      id: Math.random().toString(36).substring(7),
      weekDays: selectedDays,
      turnOnTime: startTime,
      turnOffTime: endTime,
    };
    addSchedule(newSchedule);
  };

  const handleEditSchedule = () => {
    const updatedSchedule: Schedule = {
      // id: scheduleIdToEdit || "",
      weekDays: selectedDays,
      turnOnTime: startTime,
      turnOffTime: endTime,
    };
    console.log("Updated schedule:", updatedSchedule);
    // newSchedule.id = scheduleIdToEdit || newSchedule.id;
    updateSchedule({
      url: `schedules`,
      id: scheduleIdToEdit || "",
      data: updatedSchedule,
    });
  };

  // Reset selected days and times when the component mounts
  useEffect(() => {
    // console.log("ScheduleId to edit:", editMode);
    setScheduleIdToEdit(editMode);
    if (editMode) {
      const scheduleToEdit = dbSchedules.find((s) => s.id === editMode);
      if (scheduleToEdit) {
        setSelectedDays(scheduleToEdit.weekDays);
        setStartTime(scheduleToEdit.turnOnTime);
        setEndTime(scheduleToEdit.turnOffTime);
      }
    } else {
      setSelectedDays([]);
      setStartTime("7:00");
      setEndTime("8:00");
    }
  }, [editMode, dbSchedules]);

  return (
    <View style={styles.container}>
      <DaySelector
        selectedDays={selectedDays}
        setSelectedDays={setSelectedDays}
      />
      <View style={styles.timePickerContainer}>
        <TimePicker
          startTime={startTime}
          endTime={endTime}
          setStartTime={setStartTime}
          setEndTime={setEndTime}
          isPending={isPending}
          // handleAddSchedule={handleAddSchedule}
        />
        <TouchableOpacity
          disabled={isPending}
          style={styles.addButton}
          onPress={editMode ? handleEditSchedule : handleAddSchedule}
        >
          <Text style={styles.buttonText}>
            {isPending ? "Agregando..." : editMode ? "Actualizar" : "Agregar"}
          </Text>
        </TouchableOpacity>
      </View>
      {isLoading ? (
        <ScheduleListSkeleton />
      ) : (
        <ScheduleList
          schedules={[...schedules, ...dbSchedules]}
          refetch={refetch}
          setEditMode={setEditMode}
          editMode={editMode}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#8d8d8d",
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
  timePickerContainer: {
    flexDirection: "row",
    // alignItems: "center",
    alignItems: "flex-end",
    gap: 10,
  },
});
