import Habit from "../models/Habit.js";

// ============ ADD naya habit ============
export const addHabit = async (req, res) => {
  try {
    const { name, frequency } = req.body;

    const habit = await Habit.create({
      user: req.user._id,
      name,
      frequency,
    });

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: "Error creating habit", error: error.message });
  }
};

// ============ GET saare habits ============
export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id });
    res.status(200).json(habits);
  } catch (error) {
    res.status(500).json({ message: "Error fetching habits", error: error.message });
  }
};

// ============ MARK habit as completed (aaj ke liye) ============
export const completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    if (habit.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Aaj ki date add karo aur streak +1 karo
    habit.completedDates.push(new Date());
    habit.streak += 1;
    await habit.save();

    res.status(200).json(habit);
  } catch (error) {
    res.status(500).json({ message: "Error updating habit", error: error.message });
  }
};

// ============ DELETE habit ============
export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    if (habit.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await habit.deleteOne();
    res.status(200).json({ message: "Habit deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting habit", error: error.message });
  }
};