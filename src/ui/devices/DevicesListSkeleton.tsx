import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Skeleton } from "../shared/Skeleton";

const DevicesListSkeleton = () => {
  return (
    <View style={styles.container}>
      <Skeleton width={"20%"} height={80} />
      <Skeleton width={"20%"} height={80} />
      <Skeleton width={"20%"} height={80} />
      <Skeleton width={"20%"} height={80} />
    </View>
  );
};

export default DevicesListSkeleton;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
    padding: 24,
    marginBottom: 16,
    marginTop: 16,
  },
});
