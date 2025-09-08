import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

interface AuthState {
  token: string | null;
  refreshToken?: string | null;
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  setToken: (token: string) => Promise<void>;
  setRefreshToken: (refreshToken: string) => Promise<void>;
  setUserId: (userId: string) => Promise<void>;
  setUserName: (name: string) => Promise<void>;
  setUserEmail: (email: string) => Promise<void>;
  getToken: () => Promise<string | null>;
  getRefreshToken: () => Promise<string | null>;
  getUserId: () => Promise<string | null>;
  getUserName: () => Promise<string | null>;
  getUserEmail: () => Promise<string | null>;
  removeToken: () => Promise<void>;
}

const TOKEN_KEY = "accessToken";
const TOKEN_REFRESH = "refreshToken";
const USER_NAME = "user-name";
const USER_EMAIL = "user-email";

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  userId: null,
  userName: null,
  userEmail: null,

  setToken: async (token: string) => {
    try {
      await AsyncStorage.setItem(TOKEN_KEY, token);
      set({ token });
    } catch (error) {
      console.error("Failed to store token:", error);
    }
  },

  setRefreshToken: async (refreshToken: string) => {
    try {
      await AsyncStorage.setItem(TOKEN_REFRESH, refreshToken);
      set({ refreshToken });
    } catch (error) {
      console.error("Failed to store refresh token:", error);
    }
  },

  setUserId: async (userId: string) => {
    try {
      await AsyncStorage.setItem("user-id", userId);
      set({ userId });
    } catch (error) {
      console.error("Failed to store user ID:", error);
    }
  },

  setUserName: async (name: string) => {
    try {
      await AsyncStorage.setItem(USER_NAME, name);
      set({ userName: name });
    } catch (error) {
      console.error("Failed to store user name:", error);
    }
  },

  setUserEmail: async (email: string) => {
    try {
      await AsyncStorage.setItem(USER_EMAIL, email);
      set({ userEmail: email });
    } catch (error) {
      console.error("Failed to store user email:", error);
    }
  },

  getToken: async () => {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      set({ token });
      return token;
    } catch (error) {
      console.error("Failed to get token:", error);
      return null;
    }
  },

  getRefreshToken: async () => {
    try {
      const refreshToken = await AsyncStorage.getItem(TOKEN_REFRESH);
      set({ refreshToken });
      return refreshToken;
    } catch (error) {
      console.error("Failed to get refresh token:", error);
      return null;
    }
  },

  getUserId: async () => {
    try {
      const userId = await AsyncStorage.getItem("user-id");
      set({ userId });
      return userId;
    } catch (error) {
      console.error("Failed to get user ID:", error);
      return null;
    }
  },

  getUserName: async () => {
    try {
      const userName = await AsyncStorage.getItem(USER_NAME);
      set({ userName });
      return userName;
    } catch (error) {
      console.error("Failed to get user name:", error);
      return null;
    }
  },

  getUserEmail: async () => {
    try {
      const userEmail = await AsyncStorage.getItem(USER_EMAIL);
      set({ userEmail });
      return userEmail;
    } catch (error) {
      console.error("Failed to get user email:", error);
      return null;
    }
  },

  removeToken: async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
      set({ token: null });
    } catch (error) {
      console.error("Failed to remove token:", error);
    }
  },
}));
