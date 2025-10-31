import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import expenseRoutes from "./routes/expenseRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import { createExpenseTable } from "./models/expenseModel.js";
import db from "./config/db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Initialize DB and create table
(async () => {
  try {
    await createExpenseTable();
    console.log("✅ Expense table ready");
  } catch (err) {
    console.error("❌ Error initializing DB:", err.message);
  }
})();

// ✅ Routes
app.use("/api/expenses", expenseRoutes);
app.use("/api/tickets", ticketRoutes);

// ✅ Default 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
