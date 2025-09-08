export interface ScheduleDTO {
  weekDays: string[];
  turnOnTime: string;
  turnOffTime: string;
}

export interface Schedule {
  id?: string;
  weekDays: string[];
  turnOnTime: string;
  turnOffTime: string;
}

export type WeekDay = {
  id:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";
  label: string;
};
