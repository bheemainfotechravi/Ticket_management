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

    // 🧾 Format ticket expenses (convert from text to array)
    const formattedTickets = tickets.map((t) => {
      let expenseArr = [];
      if (t.expenses && typeof t.expenses === "string" && t.expenses.trim() !== "—") {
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
      return { ...t, expenses: expenseArr };
    });

    // 📊 Calculations
    const totalVisitors = tickets.length;
    const totalIncomeINR = tickets.reduce((s, t) => s + parseFloat(t.totalINR || 0), 0);
    const totalIncomeNPR = tickets.reduce((s, t) => s + parseFloat(t.totalNPR || 0), 0);
    const totalExpensesINR = expenses.reduce((s, e) => s + parseFloat(e.costINR || 0), 0);
    const totalExpensesNPR = expenses.reduce((s, e) => s + parseFloat(e.costNPR || 0), 0);

    const profitINR = totalIncomeINR - totalExpensesINR;
    const profitNPR = totalIncomeNPR - totalExpensesNPR;

    res.json({
      dateEN: englishDate,
      tickets: formattedTickets, // ✅ include expenses per ticket
      expenses,
      totalVisitors,
      totalIncomeINR,
      totalIncomeNPR,
      totalExpensesINR,
      totalExpensesNPR,
      profitINR,
      profitNPR,
    });
  } catch (err) {
    console.error("❌ Summary Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
