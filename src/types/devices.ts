import { SeriesTypeGet } from "./series";

export interface DeviceGet {
  id: string;
  title: string;
  topic: string;
  status: boolean;
  serial: string;
  seriesTypeId: number;
  userId: string;
  seriesType: SeriesTypeGet;
}

export interface DevicePost {
  title: string;
  ssid: string;
  password: string;
  userId: string;
  seriesTypeId: number;
}

export const newDeviceFieldsRequired = {
  title: {
    required: true,
    type: "string",
  },
  ssid: {
    required: true,
    type: "string",
  },
  password: {
    required: true,
    type: "string",
  },
};

export interface DeviceGet {
  id: string;
  title: string;
  topic: string;
  status: boolean;
  serial: string;
  seriesTypeId: number;
  userId: string;
  seriesType: SeriesTypeGet;
}

export interface DataReceivedData {
  LD: number;
  area: number;
  pump: boolean;
  caudal: number;
  pressure: boolean;
  presurea: number;
  temperature: number;
  temperature1: number;
  ingreso: boolean;
  valve: boolean;
  valvea: number;
  level: number;
}

export interface DataReceived {
  data: DataReceivedData;
  topic: string;
}
