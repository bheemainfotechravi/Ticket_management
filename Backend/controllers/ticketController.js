import {
  createTicket,
  getTodayTickets,
  getTicketById,
  getTodayCount,
} from "../models/TicketModel.js";
import { getPriceByType } from "../models/TicketTypeModel.js";
import { getTodayDates } from "../utils/dateUtils.js";

const INR_TO_NPR_RATE = 1.6;

// 🎟️ Add Ticket
export const addTicket = async (req, res) => {
  try {
    const { name, type } = req.body;
    if (!name || !type)
      return res.status(400).json({ message: "All fields required" });

    const priceINR = await getPriceByType(type);
    if (!priceINR)
      return res.status(400).json({ message: "Invalid ticket type" });

    const priceNPR = (priceINR * INR_TO_NPR_RATE).toFixed(2);
    const { englishDate, nepaliDate } = getTodayDates();

    const todayCount = await getTodayCount();
    const ticketNumber = String(todayCount + 1).padStart(3, "0");
    const time = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newTicket = {
      ticketId: ticketNumber,
      name,
      type,
      priceINR,
      priceNPR,
      time,
      dateEnglish: englishDate,
      dateNepali: nepaliDate,
    };

    await createTicket(newTicket);

    res.status(201).json({ success: true, ticket: newTicket });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 📋 Get Today’s Tickets
export const getTodayTicketsController = async (req, res) => {
  try {
    const tickets = await getTodayTickets();
    res.json({ tickets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🖨️ Print Ticket
export const printTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await getTicketById(id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    ticket.barcode = `https://api.qrserver.com/v1/create-qr-code/?data=${ticket.ticket_id}`;
    res.json({ ticket });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

