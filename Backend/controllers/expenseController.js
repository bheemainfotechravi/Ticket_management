import db from "../config/db.js";

// 1️⃣ Add Expense
export const addExpense = async (req, res) => {
  try {
    const { item, costINR } = req.body;
    if (!item || !costINR) {
      return res.status(400).json({ message: "Item and costINR are required" });
    }

    const rate = 1.6;
    const costNPR = (costINR * rate).toFixed(2);

    const [result] = await db.query(
      "INSERT INTO expenses (item, costINR, costNPR) VALUES (?, ?, ?)",
      [item, costINR, costNPR]
    );

    res.status(201).json({
      id: result.insertId,
      item,
      costINR,
      costNPR,
    });
  } catch (err) {
    console.error("❌ Error adding expense:", err);
    res.status(500).json({ message: "Database error", error: err.message });
  }
};

// 2️⃣ Get Today’s Expenses
export const getTodayExpenses = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM expenses WHERE date = CURRENT_DATE");
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching expenses:", err);
    res.status(500).json({ message: "Database error", error: err.message });
  }
};
