import db from "../config/db.js";

// 🟢 Add Ticket
export const addTicket = (req, res) => {
  const {
    name,
    type,
    ticketPriceINR,
    totalINR,
    totalNPR,
    time,
    englishDate,
    nepaliDate,
    expenses,
  } = req.body;

  if (!name || !type || !ticketPriceINR) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  // 🧾 Convert expenses array/object to readable string
  let expenseText = "";
  if (Array.isArray(expenses)) {
    expenseText = expenses.map((e) => `${e.name}: ₹${e.cost}`).join(", ");
  } else if (typeof expenses === "string") {
    expenseText = expenses;
  }

  const sql = `
    INSERT INTO tickets 
    (name, type, ticketPriceINR, totalINR, totalNPR, time, englishDate, nepaliDate, expenses)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      type,
      ticketPriceINR,
      totalINR,
      totalNPR,
      time,
      englishDate,
      nepaliDate,
      expenseText,
    ],
    (err, result) => {
      if (err) {
        console.error("❌ Database Error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Database error" });
      }

      res.json({
        success: true,
        message: "✅ Ticket added successfully",
        ticketId: result.insertId,
      });
    }
  );
};

// 🟡 Get Today's Tickets
export const getTodayTickets = (req, res) => {
  const today = new Date().toLocaleDateString("en-GB"); // e.g. 03/11/2025

  const sql = `SELECT * FROM tickets WHERE englishDate = ? ORDER BY id DESC`;
  db.query(sql, [today], (err, results) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    // No need for JSON parsing — expenses are simple text now
    const formatted = results.map((t) => ({
      ...t,
      expenses: t.expenses || "—",
    }));

    res.json({ success: true, tickets: formatted });
  });
};

// 🟣 Get Ticket by ID (Print View)
export const getTicketById = (req, res) => {
  const { id } = req.params;
  const sql = `SELECT * FROM tickets WHERE id = ?`;

  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    if (results.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found" });
    }

    const ticket = results[0];
    ticket.expenses = ticket.expenses || "—";

    res.json({ success: true, ticket });
  });
};
