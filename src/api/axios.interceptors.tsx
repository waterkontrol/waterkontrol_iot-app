// axiosInterceptor.ts
import { router } from "expo-router"; // or useNavigation if you're using traditional React Navigation
import { useAuthStore } from "../utils/contexts/store";
import { api } from "./axios.config";
import { Alert } from "react-native";

export const AxiosInterceptor = () => {
  api.interceptors.request.use(
    async (config) => {
      const getToken = useAuthStore.getState().getToken;
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      const originalRequest = error.config;
      const errorMessage = error.response?.data?.message || "";
      console.log("Error message:", errorMessage);
      if (
        errorMessage.includes("Token inválido o expirado") ||
        errorMessage.includes("Invalid token")
      ) {
        const getRefreshToken = useAuthStore.getState().getRefreshToken;
        const refreshToken = await getRefreshToken();
        if (refreshToken) {
          try {
            const response = await api.post("/auth/refresh-token", {
              refreshToken,
            });
            const { accessToken } = response.data;
            const setToken = useAuthStore.getState().setToken;
            await setToken(accessToken);
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return api(originalRequest);
          } catch (err) {
            console.error("Token refresh failed:", err);
            const removeToken = useAuthStore.getState().removeToken;
            await removeToken();
            router.replace("/");
          }
        } else {
          router.replace("/login");
        }
      }
      if(errorMessage.includes("innactive user")){
        router.replace("/innactive-user");
      }
      return Promise.reject(error);
    }
  );
};
