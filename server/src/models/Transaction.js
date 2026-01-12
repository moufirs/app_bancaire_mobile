import mongoose from "mongoose";

const txSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["credit", "debit", "transfer"], required: true },
    amount: { type: Number, required: true },
    label: { type: String, default: "" },

    fromAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "Account", default: null },
    toAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "Account", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", txSchema);
