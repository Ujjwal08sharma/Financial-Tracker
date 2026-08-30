import express from "express";
import { getAllUsers, deleteUser, getPlatformStats } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// "protect" check karta hai login hai ya nahi, "adminOnly" check karta hai role admin hai ya nahi
// Dono middleware ek saath lagaye hain - matlab dono conditions poori honi chahiye
router.get("/users", protect, adminOnly, getAllUsers);
router.delete("/users/:id", protect, adminOnly, deleteUser);
router.get("/stats", protect, adminOnly, getPlatformStats);

export default router;
