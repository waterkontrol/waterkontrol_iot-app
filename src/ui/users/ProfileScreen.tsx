import { AuthContext } from "@/src/utils/contexts/authContext";
import { useAuthStore } from "@/src/utils/contexts/store";
import { useRouter } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export const ProfileScreen = () => {
  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [sucursal, setSucursal] = useState<string | null>(null);
  const authContext = useContext(AuthContext);
  const { getUserEmail, getUserName } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert(
      "Confirmar Salir",
      "¿Estás seguro de que quieres cerrar sesión?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Salir",
          style: "destructive",
          onPress: () => {
            authContext.logOut();
            router.replace("/login");
          },
        },
      ],
      { cancelable: true }
    );
  };

  const menuItems = [
    { title: "Cuenta", onPress: () => console.log("Account Pressed") },
  ];

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userName = await getUserName();
        const userEmail = await getUserEmail();
        setUserName(userName);
        setUserEmail(userEmail);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userName ? userName.charAt(0).toUpperCase() : "U"}
            </Text>
          </View>
        </View>
        <Text style={styles.name}>{userName ? userName : "John Doe"}</Text>
        <Text style={styles.email}>
          {userEmail ? userEmail : "email@email.com"}
        </Text>
      </View>

      {/* <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.onPress}
          >
            <Text style={styles.menuItemText}>{item.title}</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View> */}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: 30,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: "#666",
  },
  menuSection: {
    backgroundColor: "white",
    marginTop: 20,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  menuItemText: {
    fontSize: 16,
  },
  chevron: {
    fontSize: 20,
    color: "#666",
  },
  logoutButton: {
    marginTop: 20,
    paddingVertical: 16,
    backgroundColor: "white",
  },
  logoutText: {
    textAlign: "center",
    fontSize: 16,
    color: "#FF3B30",
  },
});

export default ProfileScreen;
