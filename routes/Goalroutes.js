import express from "express";
import {
  addGoal,
  getGoals,
  updateGoalProgress,
  deleteGoal,
} from "../controllers/goalController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addGoal);
router.get("/", protect, getGoals);
router.put("/:id/progress", protect, updateGoalProgress);
router.delete("/:id", protect, deleteGoal);

export default router;