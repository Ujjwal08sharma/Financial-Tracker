import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

// Jab koi POST request /api/auth/register pe aayegi -> registerUser function chalega
router.post("/register", registerUser);

// Jab koi POST request /api/auth/login pe aayegi -> loginUser function chalega
router.post("/login", loginUser);

export default router;
