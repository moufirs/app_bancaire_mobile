import mongoose from "mongoose";
import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";

export async function me(req, res) {
  res.json({ id: req.user.id });
}

export async function getAccounts(req, res) {
  const accounts = await Account.find({ userId: req.user.id }).sort({ createdAt: 1 });
  res.json(accounts);
}

export async function getTransactions(req, res) {
  const { type } = req.query;

  const filter = { userId: req.user.id };
  if (type && ["credit", "debit", "transfer"].includes(type)) filter.type = type;

  const txs = await Transaction.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json(txs);
}

export async function transfer(req, res) {
  const session = await mongoose.startSession();
  try {
    const { fromAccountId, toAccountId, amount, label } = req.body;

    if (!fromAccountId || !toAccountId || !amount)
      return res.status(400).json({ message: "Missing fields" });

    const amt = Number(amount);
    if (Number.isNaN(amt) || amt <= 0)
      return res.status(400).json({ message: "Invalid amount" });

    await session.withTransaction(async () => {
      const from = await Account.findOne({ _id: fromAccountId, userId: req.user.id }).session(session);
      const to = await Account.findOne({ _id: toAccountId, userId: req.user.id }).session(session);

      if (!from || !to) throw new Error("Account not found");
      if (from.balance < amt) throw new Error("Insufficient balance");

      from.balance -= amt;
      to.balance += amt;

      await from.save({ session });
      await to.save({ session });

      await Transaction.create(
        [
          {
            userId: req.user.id,
            type: "transfer",
            amount: amt,
            label: label || "Transfer",
            fromAccountId: from._id,
            toAccountId: to._id,
          },
        ],
        { session }
      );
    });

    res.status(201).json({ message: "Transfer success" });
  } catch (e) {
    res.status(400).json({ message: "Transfer failed", error: String(e.message || e) });
  } finally {
    session.endSession();
  }
}
