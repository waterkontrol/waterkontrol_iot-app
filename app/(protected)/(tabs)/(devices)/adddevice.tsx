import NewDeviceForm from "@/src/ui/devices/NewDeviceForm";
import React from "react";
import {
  StyleSheet,
  View
} from "react-native";

const adddevice = () => {
 
  return (
    <View>
      <NewDeviceForm />
    </View>
  );
};

export default adddevice;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    height: 40,
    borderRadius: 5,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
