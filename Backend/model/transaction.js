import mongoose from "mongoose";


const transactionSchema = new mongoose.Schema({
amount: { type: Number, required: true },
type: { type: String, enum: ["in", "out"], required: true }, // in = money father gave, out = expense
source: { type: String },
category: { type: String },
date: { type: Date, default: Date.now },
notes: { type: String },
receiptUrl: { type: String }
});


export default mongoose.model("Transaction", transactionSchema);