import pool from "../config/db.js";

export const getPriceByType = async (type) => {
  const [rows] = await pool.query(
    "SELECT price_inr FROM ticket_types WHERE type = ?",
    [type]
  );
  return rows[0]?.price_inr || null;
};
