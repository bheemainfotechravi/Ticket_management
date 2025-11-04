import express from "express";
import { getSummaryByDate } from "../controllers/summaryController.js";

const router = express.Router();

router.get("/summary/:date", getSummaryByDate);

export default router;
