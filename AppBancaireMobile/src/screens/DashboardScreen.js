import React, { useContext, useEffect, useState } from "react";
import { View, Text } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { apiGet } from "../services/api";

export default function DashboardScreen() {
  const { token } = useContext(AuthContext);
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/api/accounts", token);
        setAccounts(Array.isArray(data) ? data : []);
      } catch (e) {
        console.log("accounts error:", e.message);
      }
    })();
  }, [token]);

  const total = accounts.reduce((s, a) => s + (a.balance || 0), 0);

  return (
    <View style={{ padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Dashboard</Text>
      <Text>Solde total: {total} MAD</Text>

      {accounts.map((a) => (
        <View key={a._id} style={{ borderWidth: 1, padding: 12, borderRadius: 10 }}>
          <Text style={{ fontWeight: "700" }}>{String(a.type).toUpperCase()}</Text>
          <Text>{a.balance} {a.currency}</Text>
        </View>
      ))}
    </View>
  );
}
