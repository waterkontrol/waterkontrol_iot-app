import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ScheduleScreen } from "@/src/ui/devices/schedules/ScheduleScreen";

export default function Schedule() {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ flex: 1 }}>
      <ScheduleScreen 
        deviceId={id as string}
      />
    </View>
  );
}
