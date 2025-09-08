import { newDeviceFieldsRequired as fiedl } from "@/src/types/devices";
import { z } from "zod";

export const newDeviceFormSchema = z.object({
  title: z.string().min(1, { message: "El campo es requerido" }),
  ssid: z.string().min(1, { message: "El campo es requerido" }),
  password: z.string().min(1, { message: "El campo es requerido" }),
  userId: z.string().min(1, { message: "El campo es requerido" }),
});
export type NewDeviceSchema = z.infer<typeof newDeviceFormSchema>;