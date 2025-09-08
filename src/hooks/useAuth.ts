import { api } from "@/src/api/axios.config";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { ErrorApiResponse } from "../types/api";

import { useContext } from "react";
import { LogedResponse, UserLoginDTO } from "../types/users";
import { AuthContext } from "../utils/contexts/AuthContextType";

type AuthStorage = {
  token: string | null;
  setToken: (token: string) => Promise<void>;
  isLoading: boolean;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const setToken = async (accessToken: string, refreshToken: string) => {
  const context = useContext(AuthContext);
  if (context) {
    context.setToken(accessToken, refreshToken);
  } else {
    throw new Error("useAuth must be used within an AuthProvider");
  }
};

const loginUser = async (credentials: UserLoginDTO): Promise<LogedResponse> => {
  const response = await api.post<LogedResponse>("/auth/login", credentials);
  // console.log("Login response data:", response.data);
  return response.data;
};

const registerUser = async (
  credentials: UserLoginDTO
): Promise<LogedResponse> => {
  const response = await api.post<LogedResponse>("/auth/register", credentials);
  return response.data;
};

export const refreshUserToken = async (
  refreshToken: string
): Promise<{ accessToken: string }> => {
  const response = await api.post<{ accessToken: string }>(
    "/auth/refresh-token",
    { refreshToken }
  );
  return response.data;
};

/**
 * Hook específico para manejar el login de usuarios
 * @param options Opciones adicionales para la mutación del login
 */
export const useLogin = (
  options?: Omit<
    UseMutationOptions<LogedResponse, ErrorApiResponse, UserLoginDTO, unknown>,
    "mutationFn"
  >
) => {
  return useMutation<LogedResponse, ErrorApiResponse, UserLoginDTO>({
    mutationFn: loginUser,
    ...options,
  });
};

/**
 * Hook específico para manejar el registro de usuarios
 * @param options Opciones adicionales para la mutación del registro
 */
export const useRegister = (
  options?: Omit<
    UseMutationOptions<LogedResponse, ErrorApiResponse, UserLoginDTO, unknown>,
    "mutationFn"
  >
) => {
  return useMutation<LogedResponse, ErrorApiResponse, UserLoginDTO>({
    mutationFn: registerUser,
    ...options,
  });
};

