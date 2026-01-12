import React, { useContext } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {
  const { logout, reset } = useContext(AuthContext);

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Profil</Text>

      <Pressable
        onPress={logout}
        style={{ padding: 14, borderRadius: 10, borderWidth: 1, alignItems: "center" }}
      >
        <Text>Déconnexion</Text>
      </Pressable>

      <Pressable
        onPress={async () => {
          await reset();
          Alert.alert("Reset", "Storage vidé. Tu vas revoir Login.");
        }}
        style={{ padding: 14, borderRadius: 10, borderWidth: 1, alignItems: "center" }}
      >
        <Text>Reset (vider storage)</Text>
      </Pressable>
    </View>
  );
}
