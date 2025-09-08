import { addHour, format } from "@formkit/tempo";

interface UseTimeAdjusterProps {
  startTime: string;
  endTime: string;
  tzOffset: string | null;
}

export const useTimeAdjuster = ({
  startTime,
  endTime,
  tzOffset,
}: UseTimeAdjusterProps) => {
  const getAdjustedTimes = () => {
    const dateStartTime = new Date(`2025-01-01T${startTime}`).toString();
    const dateEndTime = new Date(`2025-01-01T${endTime}`).toString();

    const adjustedStartTime = addHour(
      new Date(dateStartTime),
      parseInt(tzOffset || "0")
    ).toString();

    const adjustedEndTime = addHour(
      new Date(dateEndTime),
      parseInt(tzOffset || "0")
    ).toString();

    return {
      adjustedStartTimeString: format(new Date(adjustedStartTime), "HH:mm"),
      adjustedEndTimeString: format(new Date(adjustedEndTime), "HH:mm"),
    };
  };

  return {
    getAdjustedTimes,
  };
};
