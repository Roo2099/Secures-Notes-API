// src/server.js
require("dotenv").config();          // Load .env first

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");


const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());             // Parse JSON bodies
app.use(morgan("dev"));              // Log requests in dev

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Secure Notes API is running!!!" });
});

// TODO: later we'll add:
app.use("/auth", authRoutes);
app.use("/notes", noteRoutes);

// Start server AFTER connecting DB
const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });
}

startServer();
