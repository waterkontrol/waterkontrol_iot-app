import { useAuthStore } from "@/src/utils/contexts/store";
import { MaterialIcons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  loginUserFormSchema,
  LoginUserSchema,
  registerUserFormSchema,
} from "../../adapters/user/loginForm.schema";
import { useLogin, useRegister } from "@/src/hooks/useAuth";

interface LoginFormProps {
  onLoginSuccess: () => void;
}

export const LoginForm = ({ onLoginSuccess }: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginRegister, setLoginRegister] = useState<"login" | "register">(
    "login"
  );

  const { setToken, setRefreshToken, setUserId, setUserName, setUserEmail } =
    useAuthStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginUserSchema>({
    resolver: zodResolver(loginUserFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate: register, isPending: isRegistering } = useRegister({
    onSuccess: (data) => {
      Alert.alert(
        "Registro exitoso",
        "Verificaremos tu cuenta antes de iniciar sesión."
      );
    },
    onSettled: () => {
      setLoginRegister("login");
    },

    onError: (error) => {
      Alert.alert(
        "Registration Error",
        error.response?.data?.message ||
          "An error occurred during registration."
      );
    },
  });

  const { mutate: login, isPending } = useLogin({
    onSuccess: (data) => {
      onLoginSuccess();
      setToken(data.accessToken);
      setRefreshToken(data.refreshToken);
      setUserId(data.user.id);
      setUserEmail(data.user.email);
      setUserName(data.user.username);
    },
    onError: (error) => {
      Alert.alert(
        "Login Error",
        error.response?.data?.message || "An error occurred during login."
      );
    },
  });

  const onSubmit = (data: LoginUserSchema) => {
    // login(data);
    if (loginRegister === "login") {
      login({
        email: data.email,
        password: data.password,
      });
    } else {
      register({
        username: data.username,
        email: data.email,
        password: data.password,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.inputContainer}>
          {loginRegister === "register" && (
            <>
              <Text style={styles.label}>Usuario</Text>
              <Controller
                control={control}
                name="username"
                render={({ field: { onChange, value, onBlur } }) => (
                  <TextInput
                    style={[styles.input, errors.username && styles.inputError]}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="none"
                    returnKeyType="next"
                  />
                )}
              />
              {/* {errors.username && (
                <Text style={styles.errorText}>{errors.username.message}</Text>
              )} */}
            </>
          )}
          <Text style={styles.label}>email</Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
              />
            )}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Clave</Text>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value, onBlur } }) => (
              <View style={styles.inputContainer}>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={[
                      styles.input,
                      styles.passwordInput,
                      errors.password && styles.inputError,
                    ]}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    secureTextEntry={!showPassword}
                    returnKeyType="done"
                    textContentType="password"
                    autoComplete="password"
                    defaultValue="123456"
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <MaterialIcons
                      name={showPassword ? "visibility" : "visibility-off"}
                      size={24}
                      color="#666"
                    />
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <Text style={styles.errorText}>
                    {errors.password.message}
                  </Text>
                )}
              </View>
            )}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, isPending && styles.buttonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isPending}
        >
          {isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>
              {loginRegister === "login" ? "Iniciar Sesión" : "Registrarse"}
            </Text>
          )}
        </TouchableOpacity>
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: "#ccc",
            marginVertical: 20,
          }}
        />
        <TouchableOpacity
          onPress={() =>
            setLoginRegister(loginRegister === "login" ? "register" : "login")
          }
        >
          <Text style={{ textAlign: "center", color: "#007AFF", fontSize: 16 }}>
            Aún no tienes cuenta? Regístrate
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f5f5f5",
  },
  contentContainer: {
    flexGrow: 1,
    paddingTop: 100,
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: "#333",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#ff0000",
  },
  errorText: {
    color: "#ff0000",
    fontSize: 12,
    marginTop: 4,
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    top: 12,
    padding: 4,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
