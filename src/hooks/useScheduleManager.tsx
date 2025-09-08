import { Schedule } from "@/src/types/schedules";
import { addHour, format } from "@formkit/tempo";
import { useScheduleConflictChecker } from "./useScheduleConflictChecker";
import { useTimeAdjuster } from "./useTimeAdjuster";

interface UseScheduleManagerProps {
  selectedDays: string[];
  startTime: string;
  endTime: string;
  schedules: Schedule[];
  dbSchedules: Schedule[];
  tzOffset: string | null;
  showSnackbar: (message: string) => void;
  addSchedule: (schedule: Schedule) => void;
}

export const useScheduleManager = ({
  selectedDays,
  startTime,
  endTime,
  schedules,
  dbSchedules,
  tzOffset,
  showSnackbar,
  addSchedule,
}: UseScheduleManagerProps) => {
  const validateSchedule = (): boolean => {
    if (selectedDays.length === 0) {
      showSnackbar("Por favor, selecciona al menos un día.");
      return false;
    }
    if (!startTime || !endTime) {
      showSnackbar("Por favor, selecciona una hora de inicio y fin.");
      return false;
    }
    if (startTime >= endTime) {
      showSnackbar("La hora de inicio debe ser menor que la hora de fin.");
      return false;
    }
    return true;
  };

  const { checkConflicts } = useScheduleConflictChecker({
    selectedDays,
    startTime,
    endTime,
    schedules,
    dbSchedules,
    showSnackbar,
  });

  const { getAdjustedTimes } = useTimeAdjuster({
    startTime,
    endTime,
    tzOffset,
  });

  const handleAddSchedule = () => {
    if (!validateSchedule()) return;
    if (checkConflicts()) return;

    const { adjustedStartTimeString, adjustedEndTimeString } =
      getAdjustedTimes();

    const newSchedule: Schedule = {
      id: Math.random().toString(36).substring(7),
      weekDays: selectedDays,
      turnOnTime: adjustedStartTimeString,
      turnOffTime: adjustedEndTimeString,
    };

    addSchedule(newSchedule);
  };

  return { handleAddSchedule };
};
