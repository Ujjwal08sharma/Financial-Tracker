import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Ek helper function jo JWT token banata hai (user ka "entry pass")
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "30d", // token 30 din tak valid rahega
  });
};

// ============ REGISTER (naya user banana) ============
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Step 1: Check karo ki email already exist toh nahi karta
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Step 2: Password ko hash (encrypt) karo - kabhi bhi plain password save mat karo
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Step 3: Naya user database me create karo
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Step 4: Token banao aur response bhejo
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

// ============ LOGIN (existing user login karna) ============
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: User ko email se dhundo
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Step 2: Password compare karo (hashed password se)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Step 3: Sab sahi hai, token bhejo
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};
