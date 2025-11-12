import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Message from "./models/Message.js";

// Load .env variables
dotenv.config();

const app = express();

// ✅ Allow frontend domain only (fix CORS issue)
app.use(
  cors({
    origin: "https://portfolio-frontend-gamma-nine.vercel.app", // your Vercel live site
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

// ✅ Middleware
app.use(express.json());

// ✅ MongoDB Connection
console.log("URI being used:", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ DB Error:", err));

// ✅ Routes
app.get("/", (req, res) => {
  res.send("Portfolio Backend Running 🚀");
});

app.post("/api/message", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ success: false, msg: "All fields are required." });
    }

    const newMsg = new Message({ name, email, message });
    await newMsg.save();

    res.status(201).json({ success: true, msg: "Message stored successfully" });
  } catch (error) {
    console.error("❌ Server Error:", error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

// ✅ Server Listening
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
