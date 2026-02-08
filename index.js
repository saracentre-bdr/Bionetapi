const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;
// require('dotenv').config();
// const mongoURI = process.env.MONGO_URI;

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" })); // allow larger payloads for images

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/users", require("./routes/userRoutes")); // User routes & auth
app.use("/api/observations", require("./routes/observationRoutes")); // Observation CRUD

// Test route
app.get("/", (req, res) => {
  res.send("🟢 API Server Running");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});