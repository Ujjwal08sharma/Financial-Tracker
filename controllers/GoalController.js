import Goal from "../models/Goal.js";

// ============ ADD naya goal ============
export const addGoal = async (req, res) => {
  try {
    const { goalName, targetAmount, deadline } = req.body;

    const goal = await Goal.create({
      user: req.user._id,
      goalName,
      targetAmount,
      deadline,
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: "Error creating goal", error: error.message });
  }
};

// ============ GET saare goals ============
export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id });
    res.status(200).json(goals);
  } catch (error) {
    res.status(500).json({ message: "Error fetching goals", error: error.message });
  }
};

// ============ UPDATE goal (paise add karna goal me) ============
export const updateGoalProgress = async (req, res) => {
  try {
    const { amount } = req.body; // kitna paisa add karna hai
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }

    if (goal.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    goal.savedAmount += amount;
    await goal.save();

    res.status(200).json(goal);
  } catch (error) {
    res.status(500).json({ message: "Error updating goal", error: error.message });
  }
};

// ============ DELETE goal ============
export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }

    if (goal.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await goal.deleteOne();
    res.status(200).json({ message: "Goal deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting goal", error: error.message });
  }
};