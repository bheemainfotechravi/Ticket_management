import pool from "../config/db.js";
import { getTodayDates } from "../utils/dateUtils.js";

// 🪪 Add a new ticket
export const createTicket = async (ticketData) => {
  const {
    ticketId,
    name,
    type,
    priceINR,
    priceNPR,
    time,
    dateEnglish,
    dateNepali,
  } = ticketData;

  const [result] = await pool.query(
    `INSERT INTO tickets 
     (ticket_id, name, type, price_inr, price_npr, time, date_english, date_nepali)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      ticketId,
      name,
      type,
      priceINR,
      priceNPR,
      time,
      dateEnglish,
      dateNepali,
    ]
  );

  return result.insertId;
};

// 🧾 Get all today’s tickets
export const getTodayTickets = async () => {
  const { englishDate } = getTodayDates();
  const [rows] = await pool.query(
    "SELECT * FROM tickets WHERE date_english = ? ORDER BY id DESC",
    [englishDate]
  );
  return rows;
};

// 🔍 Get single ticket by ID (for print)
export const getTicketById = async (ticketId) => {
  const [rows] = await pool.query("SELECT * FROM tickets WHERE ticket_id = ?", [
    ticketId,
  ]);
  return rows[0];
};

// 🧮 Get total count of today’s tickets
export const getTodayCount = async () => {
  const { englishDate } = getTodayDates();
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS count FROM tickets WHERE date_english = ?",
    [englishDate]
  );
  return rows[0].count;
};
