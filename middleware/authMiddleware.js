import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Ye middleware har "protected" route se pehle chalta hai
// Ye check karta hai: "Kya isse request bhejne wale ke paas valid token hai?"
export const protect = async (req, res, next) => {
  let token;

  // Frontend se token aata hai: "Authorization: Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // Token verify karo (check karo ye fake to nahi hai)
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Us user ka data nikaalo (password ke bina) aur request me attach karo
      req.user = await User.findById(decoded.id).select("-password");

      next(); // sab sahi hai, aage badho
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token invalid" });
    }
  } else {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

// Ye middleware check karta hai ki user "admin" hai ya nahi
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied, admin only" });
  }
};
