import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import Habit from "../models/Habit.js";
import Goal from "../models/Goal.js";

// ============ GET saare users (sirf admin dekh sakta hai) ============
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // password kabhi bhi mat bhejo
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

// ============ DELETE ek user (admin action) ============
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    await user.deleteOne();
    res.status(200).json({ message: "User removed" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
};

// ============ Platform ke overall stats (admin dashboard ke liye) ============
export const getPlatformStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTransactions = await Transaction.countDocuments();
    const totalHabits = await Habit.countDocuments();
    const totalGoals = await Goal.countDocuments();

    // Kitne users active hain (jinhone kam se kam ek transaction dala hai)
    const activeUserIds = await Transaction.distinct("user");

    res.status(200).json({
      totalUsers,
      activeUsers: activeUserIds.length,
      totalTransactions,
      totalHabits,
      totalGoals,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats", error: error.message });
  }
};
