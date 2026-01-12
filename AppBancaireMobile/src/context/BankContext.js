import React, { createContext, useState } from "react";

export const BankContext = createContext();

export function BankProvider({ children }) {
  const [balance, setBalance] = useState(15000);
  const [transactions, setTransactions] = useState([
    { id: 1, title: "Virement reçu", amount: 2000 },
    { id: 2, title: "Paiement", amount: -150 },
  ]);

  const transfer = (amount) => {
    const a = Number(amount);
    if (Number.isNaN(a) || a <= 0) return;

    setBalance((b) => b - a);
    setTransactions((t) => [
      { id: Date.now(), title: "Virement envoyé", amount: -a },
      ...t,
    ]);
  };

  return (
    <BankContext.Provider value={{ balance, transactions, transfer }}>
      {children}
    </BankContext.Provider>
  );
}
