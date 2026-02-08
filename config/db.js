const mongoose = require("mongoose");
require("dotenv").config(); // load env variables

const connectDB = async () => {
  try {
    const mongoUri = process.env.DB_URI;

    if (!mongoUri) {
      throw new Error("MONGO_URI is not defined in .env file");
    }

    await mongoose.connect(mongoUri);

    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;