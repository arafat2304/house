import mongoose from "mongoose";
import dotenv from "dotenv";

import Transaction from "./model/transaction.js";
import Progress from "./model/progress.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const run = async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);

    console.log("🧹 Clearing old data...");
    await Transaction.deleteMany({});
    await Progress.deleteMany({});

    console.log("🌱 Adding seed data...");

    // -------------------------
    // 1. FATHER MONEY SENT (INCOME)
    // -------------------------
    const income = [
      {
        amount: 200000,
        type: "in",
        source: "Father",
        category: "Initial Transfer",
        notes: "Main starting amount for house",
        date: new Date("2025-01-01"),
      },
      {
        amount: 150000,
        type: "in",
        source: "Father",
        category: "Second Transfer",
        notes: "For wall construction work",
        date: new Date("2025-02-10"),
      },
      {
        amount: 100000,
        type: "in",
        source: "Father",
        category: "Third Transfer",
        notes: "For roofing material",
        date: new Date("2025-03-15"),
      },
    ];

    // -------------------------
    // 2. EXPENSES (SPENDING)
    // -------------------------
    const expenses = [
      {
        amount: 45000,
        type: "out",
        source: "Builder",
        category: "Foundation Labour",
        notes: "Labour charges for foundation works",
        date: new Date("2025-01-05"),
      },
      {
        amount: 38000,
        type: "out",
        source: "Material Store",
        category: "Cement",
        notes: "Bought cement bags (65 bags)",
        date: new Date("2025-01-08"),
      },
      {
        amount: 72000,
        type: "out",
        source: "Material Store",
        category: "Bricks",
        notes: "Purchased 15,000 bricks",
        date: new Date("2025-02-12"),
      },
      {
        amount: 55000,
        type: "out",
        source: "Electrician",
        category: "Electric Work",
        notes: "Wiring + switchboards",
        date: new Date("2025-03-10"),
      },
    ];

    // Insert transactions
    await Transaction.insertMany([...income, ...expenses]);

    // -------------------------
    // 3. PROGRESS UPDATES
    // -------------------------
    const progress = [
      {
        title: "Foundation Completed",
        description: "Foundation work completed successfully.",
        status: "done",
        photos: [
          "https://res.cloudinary.com/demo/image/upload/v1710000000/foundation.jpg",
        ],
        date: new Date("2025-01-06"),
      },
      {
        title: "Walls Construction Started",
        description: "Brick wall construction started on all 4 sides.",
        status: "in-progress",
        photos: [
          "https://res.cloudinary.com/demo/image/upload/v1710000000/walls.jpg",
        ],
        date: new Date("2025-02-14"),
      },
      {
        title: "Roof Preparation",
        description: "Preparing materials for slab roofing.",
        status: "pending",
        photos: [],
        date: new Date("2025-03-18"),
      },
    ];

    // Insert progress data
    await Progress.insertMany(progress);

    console.log("✅ Seed data inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding:", err);
    process.exit(1);
  }
};

run();
