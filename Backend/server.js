import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import ticketRoutes from "./routes/ticketRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/tickets", ticketRoutes);

// 🌍 Default Route
app.get("/", (req, res) => {
  res.send("🎟️ Skating Park Backend is Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
