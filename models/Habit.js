import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String, // jaise: "Save ₹100 daily", "Track expenses", "No spend day"
      required: true,
    },
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      default: "daily",
    },
    streak: {
      type: Number,
      default: 0, // kitne din/hafte/mahine se lagatar kar rahe hain
    },
    completedDates: [
      {
        type: Date, // har baar jab habit complete ki, uski date yaha add hogi
      },
    ],
  },
  { timestamps: true }
);

const Habit = mongoose.model("Habit", habitSchema);
export default Habit;