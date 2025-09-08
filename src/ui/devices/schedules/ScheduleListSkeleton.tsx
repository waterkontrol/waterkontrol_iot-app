import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Skeleton } from "../../shared/Skeleton";

const ScheduleListSkeleton = () => {
  return (
    <View style={styles.container}>
      <Skeleton width={"80%"} height={70} />
      <Skeleton width={"20%"} height={70} />
    </View>
  );
};

export default ScheduleListSkeleton;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 16,
    marginBottom: 16,
    marginTop: 16,
  },
});
