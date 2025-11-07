

import db from "../config/db.js";

export const getSummaryByDate = async (req, res) => {
  try {
    const { date } = req.params; // e.g. "04-11-2025" or "2025-11-04"

    // 🧠 Convert date to English format DD/MM/YYYY
    const parts = date.includes("-") ? date.split("-") : date.split("/");
    let day, month, year;

    if (parts[0].length === 4) {
      // Format: YYYY-MM-DD
      year = parts[0];
      month = parts[1];
      day = parts[2];
    } else {
      // Format: DD-MM-YYYY
      day = parts[0];
      month = parts[1];
      year = parts[2];
    }

    const englishDate = `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;

    // 🎟️ Fetch Tickets (including expenses)
    const [tickets] = await db.query(
      "SELECT id, name, type, totalINR, totalNPR, time, expenses FROM tickets WHERE englishDate = ?",
      [englishDate]
    );

    // 💰 Fetch Expenses (daily expense table)
    const [expenses] = await db.query(
      "SELECT id, name, costINR, costNPR FROM expenses WHERE englishDate = ?",
      [englishDate]
    );

    // 🧾 Format ticket expenses (convert from TEXT to array)
    const formattedTickets = tickets.map((t) => {
      let expenseArr = [];
      if (t.expenses && typeof t.expenses === "string" && t.expenses.trim() !== "—") {
        try {
          // Try parsing JSON format if stored properly
          expenseArr = JSON.parse(t.expenses);
        } catch {
          // Otherwise split manually if stored like "snack: ₹100, paneer: ₹200"
          expenseArr = t.expenses
            .split(",")
            .map((item) => {
              const [name, cost] = item.split(": ₹");
              return name && cost
                ? { name: name.trim(), cost: cost.trim() }
                : null;
            })
            .filter(Boolean);
        }
      }
      return { ...t, expenses: expenseArr };
    });

    // 📊 Calculations
    const totalVisitors = tickets.length;
    const totalIncomeINR = tickets.reduce(
      (sum, t) => sum + parseFloat(t.totalINR || 0),
      0
    );
    const totalIncomeNPR = tickets.reduce(
      (sum, t) => sum + parseFloat(t.totalNPR || 0),
      0
    );

    // 🔹 Add expenses from both table + ticket-level
    let totalExpensesINR = expenses.reduce(
      (sum, e) => sum + parseFloat(e.costINR || 0),
      0
    );
    let totalExpensesNPR = expenses.reduce(
      (sum, e) => sum + parseFloat(e.costNPR || 0),
      0
    );

    // 🔸 Include expenses from each ticket
    formattedTickets.forEach((ticket) => {
      ticket.expenses.forEach((exp) => {
        // अगर cost में " / ₨" format है तो दोनों निकालो
        if (typeof exp.cost === "string" && exp.cost.includes("/ ₨")) {
          const [inr, npr] = exp.cost.split("/ ₨");
          totalExpensesINR += parseFloat(inr.trim() || 0);
          totalExpensesNPR += parseFloat(npr.trim() || 0);
        } else {
          totalExpensesINR += parseFloat(exp.cost || 0);
          // अगर NPR न दिया हो तो 1 INR = 2 NPR ratio मान सकते हैं
          totalExpensesNPR += parseFloat(exp.cost || 0) * 2;
        }
      });
    });

    // 🧮 Profit
    const profitINR = totalIncomeINR - totalExpensesINR;
    const profitNPR = totalIncomeNPR - totalExpensesNPR;

    // ✅ Final Response
    res.json({
      dateEN: englishDate,
      tickets: formattedTickets,
      expenses,
      totalVisitors,
      totalIncomeINR,
      totalIncomeNPR,
      totalExpensesINR: parseFloat(totalExpensesINR.toFixed(2)),
      totalExpensesNPR: parseFloat(totalExpensesNPR.toFixed(2)),
      profitINR: parseFloat(profitINR.toFixed(2)),
      profitNPR: parseFloat(profitNPR.toFixed(2)),
    });
  } catch (err) {
    console.error("❌ Summary Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
