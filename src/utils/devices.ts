import AsyncStorage from "@react-native-async-storage/async-storage";

const DEVICES= "devices";

export const storeDevices = async (devices: string[]) => {
  try {
    await AsyncStorage.setItem(DEVICES, JSON.stringify(devices));
  } catch (error) {
    console.error("Failed to store devices:", error);
  }
};
export const getDevices = async (): Promise<string[] | null> => {
  try {
    const devices = await AsyncStorage.getItem(DEVICES);
    return devices ? JSON.parse(devices) : null;
  } catch (error) {
    console.error("Failed to get devices:", error);
    return null;
  }
}