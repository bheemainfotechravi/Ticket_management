import db from "../config/db.js";

// 🟢 Add Ticket
export const addTicket = async (req, res) => {
  try {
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

    if (!name || !type || !ticketPriceINR)
      return res.status(400).json({ success: false, message: "Missing fields" });

    // 🧾 Format expenses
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

    const [result] = await db.query(sql, [
      name,
      type,
      ticketPriceINR,
      totalINR,
      totalNPR,
      time,
      englishDate,
      nepaliDate,
      expenseText,
    ]);

    res.json({
      success: true,
      message: "✅ Ticket added successfully",
      ticketId: result.insertId,
    });
  } catch (err) {
    console.error("❌ Database Error:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};

// 🟡 Get Today's Tickets
export const getTodayTickets = async (req, res) => {
  try {
    const today = new Date().toLocaleDateString("en-GB");
    const sql = `SELECT * FROM tickets WHERE englishDate = ? ORDER BY id DESC`;
    const [results] = await db.query(sql, [today]);

    const formatted = results.map((t) => ({
      ...t,
      expenses: t.expenses || "—",
    }));

    res.json({ success: true, tickets: formatted });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};

// 🟣 Get Ticket by ID (Print View)
export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `SELECT * FROM tickets WHERE id = ?`;
    const [results] = await db.query(sql, [id]);

    if (results.length === 0)
      return res.status(404).json({ success: false, message: "Ticket not found" });

    const ticket = results[0];
    ticket.expenses = ticket.expenses || "—";

    res.json({ success: true, ticket });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};
