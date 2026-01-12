import React, { useContext, useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { apiGet, apiPost } from "../services/api";

export default function TransferScreen() {
  const { token } = useContext(AuthContext);

  const [accounts, setAccounts] = useState([]);
  const [fromAccountId, setFromAccountId] = useState("");
  const [toAccountId, setToAccountId] = useState("");
  const [amount, setAmount] = useState("100");
  const [label, setLabel] = useState("Transfer");

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/api/accounts", token);
        const arr = Array.isArray(data) ? data : [];
        setAccounts(arr);
        if (arr[0]?._id) setFromAccountId(arr[0]._id);
        if (arr[1]?._id) setToAccountId(arr[1]._id);
      } catch (e) {
        console.log(e.message);
      }
    })();
  }, [token]);

  const handleTransfer = async () => {
    try {
      if (!fromAccountId || !toAccountId) return Alert.alert("Erreur", "Choisis les comptes");
      const data = await apiPost("/api/transfers", {
        fromAccountId,
        toAccountId,
        amount: Number(amount),
        label,
      });
      Alert.alert("OK", data.message || "Transfer success");
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Virement</Text>

      <Text>From AccountId</Text>
      <TextInput value={fromAccountId} onChangeText={setFromAccountId}
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

      <Text>To AccountId</Text>
      <TextInput value={toAccountId} onChangeText={setToAccountId}
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

      <TextInput
        placeholder="Montant"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }}
      />
      <TextInput
        placeholder="Libellé"
        value={label}
        onChangeText={setLabel}
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }}
      />

      <Pressable
        onPress={handleTransfer}
        style={{ padding: 14, borderRadius: 10, borderWidth: 1, alignItems: "center" }}
      >
        <Text>Confirmer</Text>
      </Pressable>

      <Text style={{ opacity: 0.6 }}>
        (Pour la soutenance on remplacera les champs IDs par un vrai sélecteur.)
      </Text>
    </View>
  );
}
