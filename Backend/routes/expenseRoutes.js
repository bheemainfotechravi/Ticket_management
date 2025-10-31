import express from "express";
import { addExpense, getTodayExpenses } from "../controllers/expenseController.js";

const router = express.Router();

router.post("/add", addExpense);
router.get("/today", getTodayExpenses);

export default router;
