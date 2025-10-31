import db from "../config/db.js";

export const createExpenseTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS expenses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      item VARCHAR(100) NOT NULL,
      costINR DECIMAL(10,2) NOT NULL,
      costNPR DECIMAL(10,2) NOT NULL,
      date DATE DEFAULT (CURRENT_DATE)
    )
  `;
  await db.query(sql);
};
