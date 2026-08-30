import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    // Ye batata hai ki ye transaction KIS USER ki hai
    // Har user ka data alag rahe, isliye userId zaruri hai
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // User model se connected hai
      required: true,
    },
    type: {
      type: String,
      enum: ["income", "expense"], // sirf ye 2 values allowed
      required: true,
    },
    category: {
      type: String, // jaise: "Food", "Rent", "Salary", "Transport"
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      default: "",
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;