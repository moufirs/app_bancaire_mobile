import React, { useContext, useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { apiPost } from "../services/api";

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("test@mail.com");
  const [password, setPassword] = useState("123456");

  const handleLogin = async () => {
    try {
      const data = await apiPost("/api/auth/login", { email, password });
      await login(data.token);
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Connexion</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }}
      />
      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }}
      />

      <Pressable
        onPress={handleLogin}
        style={{ padding: 14, borderRadius: 10, borderWidth: 1, alignItems: "center" }}
      >
        <Text>Se connecter</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Register")}>
        <Text style={{ textDecorationLine: "underline" }}>Créer un compte</Text>
      </Pressable>
    </View>
  );
}
