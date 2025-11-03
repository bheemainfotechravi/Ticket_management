import db from "../config/db.js";

export const createTicketTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS tickets (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      type VARCHAR(50),
      ticketPriceINR DECIMAL(10,2),
      totalINR DECIMAL(10,2),
      totalNPR DECIMAL(10,2),
      time VARCHAR(20),
      englishDate VARCHAR(20),
      nepaliDate VARCHAR(20),
      expenses JSON
    )
  `;
  db.query(sql, (err) => {
    if (err) console.log("❌ Error creating table:", err);
    else console.log("✅ Tickets table ready");
  });
};
