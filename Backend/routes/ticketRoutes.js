import express from "express";
import {
  addTicket,
  getTodayTickets,
  getTicketById,
} from "../controllers/ticketController.js";

const router = express.Router();

router.post("/add", addTicket);
router.get("/today", getTodayTickets);
router.get("/print/:id", getTicketById);

export default router;
