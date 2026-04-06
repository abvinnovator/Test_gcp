// server.js - Entry point
require("dotenv").config();
const express = require("express");
const { connectDB } = require("./db");
const itemsRouter = require("./routes/items");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware - parse JSON body
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "CRUD API is running" });
});

// CRUD routes
app.use("/api/items", itemsRouter);

// Start server after DB connection
async function start() {
  try {
    await connectDB(process.env.MONGO_URI, process.env.DB_NAME);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start:", err.message);
    process.exit(1);
  }
}

start();
