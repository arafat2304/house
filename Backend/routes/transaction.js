import express from "express";
import Transaction from "../model/transaction.js";

const router = express.Router();

// ADD INCOME OR EXPENSE
router.post("/", async (req, res) => {
  try {
    const { amount, type, category, source, notes } = req.body;

    if (!amount || !type) {
      return res.status(400).json({ message: "Amount and type required" });
    }

    const tx = new Transaction({
      amount,
      type,
      category,
      source,
      notes,
      date: Date.now(),
    });

    await tx.save();
    res.json(tx);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL
router.get("/", async (req, res) => {
  const list = await Transaction.find().sort({ date: -1 });
  res.json(list);
});

// SUMMARY
router.get("/summary", async (req, res) => {
  const list = await Transaction.find();

  const totalIn = list
    .filter((t) => t.type === "in")
    .reduce((s, t) => s + t.amount, 0);

  const totalOut = list
    .filter((t) => t.type === "out")
    .reduce((s, t) => s + t.amount, 0);

  res.json({
    totalIn,
    totalOut,
    remaining: totalIn - totalOut,
  });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
