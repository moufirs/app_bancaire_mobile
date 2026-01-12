import React, { useContext, useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { apiPost } from "../services/api";

export default function RegisterScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      if (!fullName || !email || !password) {
        return Alert.alert("Erreur", "Tous les champs sont obligatoires");
      }
      const data = await apiPost("/api/auth/register", { fullName, email, password });
      await login(data.token);
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Inscription</Text>

      <TextInput
        placeholder="Nom complet"
        value={fullName}
        onChangeText={setFullName}
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }}
      />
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
        onPress={handleRegister}
        style={{ padding: 14, borderRadius: 10, borderWidth: 1, alignItems: "center" }}
      >
        <Text>Créer un compte</Text>
      </Pressable>

      <Pressable onPress={() => navigation.goBack()}>
        <Text style={{ textDecorationLine: "underline" }}>Retour connexion</Text>
      </Pressable>
    </View>
  );
}
