import db from "../config/db.js";

// 💱 Conversion rate (1 INR = 1.6 NPR)
const CONVERSION_RATE = 1.6;

/* 📜 Get all unique history dates */
export const getAllHistory = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT DISTINCT englishDate, nepaliDate 
      FROM tickets 
      ORDER BY englishDate DESC
    `);

    res.json({ success: true, history: rows });
  } catch (error) {
    console.error("❌ Error fetching history:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching history",
      error: error.message,
    });
  }
};

/* 📅 Get full details for a specific date */
export const getHistoryByDate = async (req, res) => {
  try {
    const { date } = req.params;
    let englishDate;

    // 🔁 Normalize date format to DD/MM/YYYY (same as DB)
    const parts = date.includes("-") ? date.split("-") : date.split("/");
    if (parts[0].length === 4) {
      englishDate = `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
    } else {
      englishDate = `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
    }

    // 🎟️ Fetch all tickets for that date
    const [tickets] = await db.query(
      `SELECT * FROM tickets WHERE englishDate = ?`,
      [englishDate]
    );

    if (!tickets.length) {
      return res.status(404).json({
        success: false,
        message: `No records found for date: ${englishDate}`,
      });
    }

    // 💰 Total income (INR)
    const totalIncomeINR = tickets.reduce(
      (sum, t) => sum + (parseFloat(t.totalINR) || 0),
      0
    );

    // 🧾 Collect all expenses
    let allExpenses = [];

    tickets.forEach((t) => {
      if (!t.expenses || t.expenses.trim() === "" || t.expenses.trim() === "—")
        return;

      let parsedExpenses = [];

      try {
        // Try JSON first
        const parsed = JSON.parse(t.expenses);
        if (Array.isArray(parsed)) {
          parsedExpenses = parsed.map((e) => ({
            name: e.name || "Unknown",
            cost: e.cost || e.amount || "0",
          }));
        }
      } catch {
        // Otherwise, handle text format like "snack: ₹100 / ₨160, paneer: ₹200 / ₨320"
        const items = t.expenses.split(",").map((e) => e.trim());
        parsedExpenses = items.map((item) => {
          const [name, cost] = item.split(":");
          return {
            name: (name || "").trim(),
            cost: (cost || "0").trim(),
          };
        });
      }

      // push into main expense array
      allExpenses.push(...parsedExpenses);
      // attach back to ticket also (for table display)
      t.expenses = parsedExpenses;
    });

    // 💸 Calculate total expenses
    let totalExpensesINR = 0;
    let totalExpensesNPR = 0;

    allExpenses.forEach((e) => {
      let cost = e.cost || e.amount || "0";

      if (typeof cost === "string" && cost.includes("/ ₨")) {
        // Format like "100 / ₨160"
        const [inr, npr] = cost.split("/ ₨");
        totalExpensesINR += parseFloat(inr.replace(/[^\d.]/g, "") || 0);
        totalExpensesNPR += parseFloat(npr.replace(/[^\d.]/g, "") || 0);
      } else {
        const val = parseFloat(cost.replace(/[^\d.]/g, "") || 0);
        totalExpensesINR += val;
        totalExpensesNPR += val * CONVERSION_RATE;
      }
    });

    // 🧮 Profit
    const totalIncomeNPR = totalIncomeINR * CONVERSION_RATE;
    const profitINR = totalIncomeINR - totalExpensesINR;
    const profitNPR = totalIncomeNPR - totalExpensesNPR;

    // ✅ Final response
    res.json({
      success: true,
      dateEN: englishDate,
      dateNP: tickets[0].nepaliDate,
      totalVisitors: tickets.length,
      totalIncomeINR: parseFloat(totalIncomeINR.toFixed(2)),
      totalIncomeNPR: parseFloat(totalIncomeNPR.toFixed(2)),
      totalExpensesINR: parseFloat(totalExpensesINR.toFixed(2)),
      totalExpensesNPR: parseFloat(totalExpensesNPR.toFixed(2)),
      profitINR: parseFloat(profitINR.toFixed(2)),
      profitNPR: parseFloat(profitNPR.toFixed(2)),
      records: tickets, // tickets now include expenses array
      expenses: allExpenses,
    });
  } catch (error) {
    console.error("❌ Error fetching history by date:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching history by date",
      error: error.message,
    });
  }
};
