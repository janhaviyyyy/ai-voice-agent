import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoute from "./routes/chat.js";

dotenv.config();

const app = express();

// 🔥 Debug logger
app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.url);
  next();
});

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", chatRoute);

// Test route
app.get("/", (req, res) => {
  res.send("Server running");
});

// 🚀 CHANGE PORT HERE
const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});