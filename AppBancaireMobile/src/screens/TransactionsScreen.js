import React, { useContext, useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { apiGet } from "../services/api";

export default function TransactionsScreen() {
  const { token } = useContext(AuthContext);
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/api/transactions", token);
        setTxs(Array.isArray(data) ? data : []);
      } catch (e) {
        console.log("tx error:", e.message);
      }
    })();
  }, [token]);

  return (
    <View style={{ padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Transactions</Text>

      <FlatList
        data={txs}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, padding: 12, borderRadius: 10, marginBottom: 10 }}>
            <Text style={{ fontWeight: "700" }}>{item.type} • {item.amount} MAD</Text>
            <Text>{item.label || "-"}</Text>
            <Text>{new Date(item.createdAt).toLocaleString()}</Text>
          </View>
        )}
      />
    </View>
  );
}
