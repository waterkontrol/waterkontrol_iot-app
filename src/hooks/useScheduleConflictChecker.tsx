import { Schedule } from "@/src/types/schedules";

interface UseScheduleConflictCheckerProps {
  selectedDays: string[];
  startTime: string;
  endTime: string;
  schedules: Schedule[];
  dbSchedules: Schedule[];
  showSnackbar: (message: string) => void;
}

export const useScheduleConflictChecker = ({
  selectedDays,
  startTime,
  endTime,
  schedules,
  dbSchedules,
  showSnackbar,
}: UseScheduleConflictCheckerProps) => {
  const checkConflicts = (): boolean => {
    const allSchedules = [...schedules, ...dbSchedules];
    const hasConflictingSchedule = selectedDays.some((selectedDay) => {
      return allSchedules.some((schedule) => {
        if (schedule.weekDays.includes(selectedDay)) {
          const existingStart = new Date(`2025-01-01T${schedule.turnOnTime}`);
          const existingEnd = new Date(`2025-01-01T${schedule.turnOffTime}`);
          const newStart = new Date(`2025-01-01T${startTime}`);
          const newEnd = new Date(`2025-01-01T${endTime}`);

          return !(newEnd <= existingStart || newStart >= existingEnd);
        }
        return false;
      });
    });

    if (hasConflictingSchedule) {
      showSnackbar(
        "El nuevo horario debe estar fuera del rango de los horarios existentes para los días seleccionados."
      );
      return true;
    }
    return false;
  };

  return { checkConflicts };
};
