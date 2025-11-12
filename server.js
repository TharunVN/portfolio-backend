import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import Message from "./models/Message.js";

 // Load .env variables

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
console.log("URI being used:", process.env.MONGO_URI); // 👈 Added this line for debugging

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Portfolio Backend Running 🚀");
});

app.post("/api/message", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMsg = new Message({ name, email, message });
    await newMsg.save();
    res.status(201).json({ success: true, msg: "Message stored successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

// Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
