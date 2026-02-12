const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true })); // ✅ IMPORTANT for multipart/form-data

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // ✅ IMPORTANT

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/observations", require("./routes/observationRoutes"));

// Test route
app.get("/", (req, res) => {
  res.send("🟢 API Server Running");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});