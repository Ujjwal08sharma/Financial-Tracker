import mongoose from "mongoose";

// Ye function MongoDB database se connection banata hai
// process.env.MONGO_URI hum .env file se secretly load karenge (aage bataunga)
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Database connection error: ${error.message}`);
    process.exit(1); // agar connect nahi hua, server band kar do
  }
};

export default connectDB;
