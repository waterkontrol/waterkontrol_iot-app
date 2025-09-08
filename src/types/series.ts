export interface SeriesTypeGet {
  id: number;
  title: string;
  description: string;
  pressure?: boolean;
  pressurea?: boolean;
  temperature?: boolean;
  ingreso?: boolean;
  valve?: boolean;
  valvea?: boolean;
  caudal?: boolean;
  level?: boolean;
  pump?: boolean;
  turnOnCommand?: string;
  turnOffCommand?: string;
}
