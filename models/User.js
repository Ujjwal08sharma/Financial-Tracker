import mongoose from "mongoose";

// Schema = ek blueprint/template ki tarah, jo batata hai
// database me har "User" ke paas kaunse fields honge
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true, // do users same email se register nahi kar sakte
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["user", "admin"], // sirf ye do values allowed hain
      default: "user",
    },
  },
  {
    timestamps: true, // automatically createdAt / updatedAt add ho jaayega
  }
);

const User = mongoose.model("User", userSchema);
export default User;
