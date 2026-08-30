import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import habitRoutes from "./routes/habitRoutes.js";
import goalRoutes from "./routes/goalRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config(); // .env file se secret values load karo
connectDB(); // MongoDB se connect karo

const app = express();

app.use(cors()); // frontend ko backend se baat karne do
app.use(express.json()); // request body ko JSON me padhne ke liye

// Ek simple test route
app.get("/", (req, res) => {
  res.send("Financial Habit Tracker API is running...");
});

// Auth se related saare routes /api/auth se shuru honge
// e.g. /api/auth/register, /api/auth/login
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});