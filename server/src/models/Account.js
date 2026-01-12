import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["checking", "savings"], required: true },
    balance: { type: Number, default: 0 },
    currency: { type: String, default: "MAD" },
  },
  { timestamps: true }
);

export default mongoose.model("Account", accountSchema);
