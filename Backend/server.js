import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import transactionsRouter from "./routes/transaction.js";
import progressRouter from "./routes/progress.js";
import photosRouter from "./routes/photos.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


// static uploads
app.use("/uploads", express.static(path.join(process.cwd(), process.env.UPLOAD_DIR || "uploads")));


// routes
app.use("/api/transactions", transactionsRouter);
app.use("/api/progress", progressRouter);
app.use("/api/photos", photosRouter);


const PORT = process.env.PORT || 5000;


mongoose
.connect(process.env.MONGO_URI)
.then(() => {
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => console.error(err));