// routes/historyRoutes.js
import express from "express";
import {
  getAllHistory,
  getHistoryByDate,
} from "../controllers/historyController.js";

const router = express.Router();

// ✅ Get all history
router.get("/", getAllHistory);

// ✅ Get history by date (e.g., /api/history/2025-11-04)
router.get("/:date", getHistoryByDate);

export default router;
