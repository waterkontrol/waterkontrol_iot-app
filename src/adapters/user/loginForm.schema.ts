import { loginUserFieldsRequired } from "../../types/users";
import { z } from "zod";

export const registerUserFormSchema = z.object({
  username: z.string().min(5, { message: "El campo es requerido" }),
  email: z
    .string()
    .min(6, { message: "El campo es requerido" })
    .email({ message: "Email inválido" }),
  password: z.string().min(6, { message: "El campo es requerido" }),
});
export type RegisterUserSchema = z.infer<typeof registerUserFormSchema>;

export const loginUserFormSchema = z.object({
  username: z.string().optional(),
  email: z.string().min(1, { message: "El campo es requerido" }),
  password: z.string().min(1, { message: "El campo es requerido" }),
});
export type LoginUserSchema = z.infer<typeof loginUserFormSchema>;
