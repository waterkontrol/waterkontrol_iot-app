import { LoginForm } from "@/src/ui/users/LoginForm";
import { AuthContext } from "@/src/utils/contexts/authContext";
import React, { useContext } from "react";
import { StyleSheet } from "react-native";

const LoginSreen = () => {
  const authContext = useContext(AuthContext);
  return (
    <LoginForm
      onLoginSuccess={() => {
        authContext.logIn();
      }}
    />
  );
};

export default LoginSreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0", // Example background color
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    margin: 10,
  },
});
