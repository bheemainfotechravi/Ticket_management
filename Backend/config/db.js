import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

// ✅ Create a promise-based pool connection
const db = mysql
  .createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  })
  .promise(); // <-- this enables async/await

// ✅ Test connection
db.query("SELECT 1")
  .then(() => console.log("✅ MySQL Connected Successfully"))
  .catch((err) => console.error("❌ MySQL Connection Failed:", err));

export default db;
