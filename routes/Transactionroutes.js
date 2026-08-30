import express from "express";
import {
  addTransaction,
  getTransactions,
  deleteTransaction,
  getSummary,
} from "../controllers/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// "protect" middleware har route se pehle chalega
// Matlab: bina login/token ke koi bhi transaction add/dekh/delete nahi kar sakta
router.post("/", protect, addTransaction);
router.get("/", protect, getTransactions);
router.get("/summary", protect, getSummary);
router.delete("/:id", protect, deleteTransaction);

export default router;