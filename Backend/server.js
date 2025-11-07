import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import { createTicketTable } from "./models/ticketModel.js";

import ticketRoutes from "./routes/ticketRoutes.js";
import summaryRoutes from "./routes/summaryRoutes.js";
import historyRoutes from "./routes/historyRoutes.js"; // ✅ New route added
import settingsRoutes from "./routes/settingsRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Initialize table
createTicketTable();

// Routes
app.use("/api/tickets", ticketRoutes);
app.use("/api", summaryRoutes);

app.use("/api/history", historyRoutes);

app.use("/api/settings", settingsRoutes);



// Default route
app.get("/", (req, res) => {
  res.send("🎟️ Skating Park Backend is Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
