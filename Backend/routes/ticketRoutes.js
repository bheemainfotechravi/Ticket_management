import express from "express";
import {
  addTicket,
  getTodayTicketsController,
  printTicket,
} from "../controllers/ticketController.js";

const router = express.Router();

router.post("/add", addTicket);
router.get("/today", getTodayTicketsController);
router.get("/print/:id", printTicket);

export default router;
