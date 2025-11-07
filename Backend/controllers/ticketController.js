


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
      return res.status(400).json({
        success: false,
        message: "Missing fields",
      });

    // 🧾 Format expenses for TEXT column — show both INR and NPR
    let expenseText = "";
    let totalExpenseINR = 0;
    let totalExpenseNPR = 0;

    if (Array.isArray(expenses)) {
      expenseText = expenses
        .map((e) => {
          const costINR = Number(e.costINR || e.cost || 0);
          const costNPR = Number(e.costNPR || Math.round(costINR * 1.6)); // 1 INR = 1.6 NPR
          totalExpenseINR += costINR;
          totalExpenseNPR += costNPR;
          return `${e.name}: ₹${costINR} / ₨${costNPR}`;
        })
        .join(", ");
    } else if (typeof expenses === "string") {
      expenseText = expenses;
    }

    // 🟢 Insert ticket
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

    // 🟡 If there are any expenses, insert into 'expenses' table also
    if (totalExpenseINR > 0) {
      const expenseSql = `
        INSERT INTO expenses (dateEN, expenseINR, expenseNPR, details)
        VALUES (?, ?, ?, ?)
      `;
      await db.query(expenseSql, [
        englishDate,
        totalExpenseINR,
        totalExpenseNPR,
        expenseText,
      ]);
    }

    res.json({
      success: true,
      message: "✅ Ticket added successfully",
      ticketId: result.insertId,
    });
  } catch (err) {
    console.error("❌ Database Error:", err);
    res.status(500).json({
      success: false,
      message: "Database error",
    });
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
      expenses: t.expenses && t.expenses.trim() !== "" ? t.expenses : "—",
    }));

    res.json({ success: true, tickets: formatted });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({
      success: false,
      message: "Database error",
    });
  }
};

// 🟣 Get Ticket by ID (Print View)
export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `SELECT * FROM tickets WHERE id = ?`;
    const [results] = await db.query(sql, [id]);

    if (results.length === 0)
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found" });

    const ticket = results[0];
    ticket.expenses = ticket.expenses || "—";

    res.json({ success: true, ticket });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({
      success: false,
      message: "Database error",
    });
  }
};
