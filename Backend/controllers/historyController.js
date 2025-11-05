// // import db from "../config/db.js";

// // // 📜 Get all unique history dates
// // export const getAllHistory = async (req, res) => {
// //   try {
// //     const [rows] = await db.query(`
// //       SELECT DISTINCT englishDate, nepaliDate 
// //       FROM tickets 
// //       ORDER BY englishDate DESC
// //     `);

// //     res.json({ success: true, history: rows });
// //   } catch (error) {
// //     console.error("❌ Error fetching history:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Error fetching history",
// //       error: error.message,
// //     });
// //   }
// // };

// // // 📅 Get full details for a specific date
// // export const getHistoryByDate = async (req, res) => {
// //   try {
// //     const { date } = req.params;

// //     const [tickets] = await db.query(
// //       `SELECT * FROM tickets WHERE englishDate = ?`,
// //       [date]
// //     );

// //     if (!tickets.length) {
// //       return res.status(404).json({
// //         success: false,
// //         message: `No records found for date: ${date}`,
// //       });
// //     }

// //     const totalIncome = tickets.reduce(
// //       (sum, t) => sum + (parseFloat(t.totalINR) || 0),
// //       0
// //     );

// //     let allExpenses = [];
// //     tickets.forEach((t) => {
// //       if (t.expenses) {
// //         try {
// //           const parsed =
// //             typeof t.expenses === "string"
// //               ? JSON.parse(t.expenses)
// //               : t.expenses;
// //           if (Array.isArray(parsed)) allExpenses.push(...parsed);
// //         } catch {
// //           allExpenses.push(...t.expenses.split(",").map((e) => e.trim()));
// //         }
// //       }
// //     });

// //     const totalExpenses = allExpenses.reduce((sum, e) => {
// //       if (typeof e === "object" && e.amount)
// //         return sum + parseFloat(e.amount || 0);
// //       return sum;
// //     }, 0);

// //     res.json({
// //       success: true,
// //       dateEN: date,
// //       dateNP: tickets[0].nepaliDate,
// //       totalVisitors: tickets.length,
// //       totalIncomeINR: totalIncome,
// //       totalExpensesINR: totalExpenses,
// //       profitINR: totalIncome - totalExpenses,
// //       records: tickets,
// //       expenses: allExpenses,
// //     });
// //   } catch (error) {
// //     console.error("❌ Error fetching history by date:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Error fetching history by date",
// //       error: error.message,
// //     });
// //   }
// // };



// // controllers/historyController.js
// import db from "../config/db.js";

// // 📜 Get all unique history dates (from tickets)
// export const getAllHistory = async (req, res) => {
//   try {
//     const [rows] = await db.query(`
//       SELECT DISTINCT englishDate, nepaliDate 
//       FROM tickets 
//       ORDER BY englishDate DESC
//     `);

//     res.json({ success: true, history: rows });
//   } catch (error) {
//     console.error("❌ Error fetching history:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error fetching history",
//       error: error.message,
//     });
//   }
// };

// // 📅 Get full details for a specific date
// export const getHistoryByDate = async (req, res) => {
//   try {
//     const { date } = req.params; // e.g. 11-04-2025 or 2025-11-04

//     // 🔁 Convert date into DD/MM/YYYY (same as stored in tickets)
//     const parts = date.includes("-") ? date.split("-") : date.split("/");
//     let day, month, year;

//     if (parts[0].length === 4) {
//       // YYYY-MM-DD → 2025-11-04
//       year = parts[0];
//       month = parts[1];
//       day = parts[2];
//     } else {
//       // DD-MM-YYYY → 11-04-2025
//       day = parts[0];
//       month = parts[1];
//       year = parts[2];
//     }

//     const englishDate = `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;

//     // 🎟️ Fetch tickets of that day
//     const [tickets] = await db.query(
//       `SELECT * FROM tickets WHERE englishDate = ?`,
//       [englishDate]
//     );

//     if (!tickets.length) {
//       return res.status(404).json({
//         success: false,
//         message: `No records found for date: ${englishDate}`,
//       });
//     }

//     // 💰 Calculate totals
//     const totalIncome = tickets.reduce(
//       (sum, t) => sum + (parseFloat(t.totalINR) || 0),
//       0
//     );

//     // 🧾 Parse expenses
//     let allExpenses = [];
//     tickets.forEach((t) => {
//       if (t.expenses) {
//         try {
//           const parsed =
//             typeof t.expenses === "string"
//               ? JSON.parse(t.expenses)
//               : t.expenses;
//           if (Array.isArray(parsed)) allExpenses.push(...parsed);
//         } catch {
//           allExpenses.push(...t.expenses.split(",").map((e) => e.trim()));
//         }
//       }
//     });

//     const totalExpenses = allExpenses.reduce((sum, e) => {
//       if (typeof e === "object" && e.cost)
//         return sum + parseFloat(e.cost || 0);
//       return sum;
//     }, 0);

//     res.json({
//       success: true,
//       dateEN: englishDate,
//       dateNP: tickets[0].nepaliDate,
//       totalVisitors: tickets.length,
//       totalIncomeINR: totalIncome,
//       totalExpensesINR: totalExpenses,
//       profitINR: totalIncome - totalExpenses,
//       records: tickets,
//       expenses: allExpenses,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching history by date:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error fetching history by date",
//       error: error.message,
//     });
//   }
// };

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
    const { date } = req.params; // supports 2025-11-05 or 11-05-2025
    let englishDate;

    // 🔁 Normalize date format to DD/MM/YYYY (same as DB)
    const parts = date.includes("-") ? date.split("-") : date.split("/");
    if (parts[0].length === 4) {
      // YYYY-MM-DD
      englishDate = `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
    } else {
      // DD-MM-YYYY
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

    // 💰 Calculate total income (INR)
    const totalIncomeINR = tickets.reduce(
      (sum, t) => sum + (parseFloat(t.totalINR) || 0),
      0
    );

    // 🧾 Collect all expenses
    let allExpenses = [];
    tickets.forEach((t) => {
      if (t.expenses) {
        try {
          const parsed =
            typeof t.expenses === "string"
              ? JSON.parse(t.expenses)
              : t.expenses;
          if (Array.isArray(parsed)) allExpenses.push(...parsed);
        } catch {
          allExpenses.push(...t.expenses.split(",").map((e) => e.trim()));
        }
      }
    });

    // 💸 Calculate total expenses (INR)
    const totalExpensesINR = allExpenses.reduce((sum, e) => {
      if (typeof e === "object" && (e.amount || e.cost))
        return sum + parseFloat(e.amount || e.cost || 0);
      return sum;
    }, 0);

    // 💱 Convert INR to NPR
    const totalIncomeNPR = (totalIncomeINR * CONVERSION_RATE).toFixed(2);
    const totalExpensesNPR = (totalExpensesINR * CONVERSION_RATE).toFixed(2);
    const profitINR = totalIncomeINR - totalExpensesINR;
    const profitNPR = (profitINR * CONVERSION_RATE).toFixed(2);

    // ✅ Send final response
    res.json({
      success: true,
      dateEN: englishDate,
      dateNP: tickets[0].nepaliDate,
      totalVisitors: tickets.length,
      totalIncomeINR,
      totalIncomeNPR,
      totalExpensesINR,
      totalExpensesNPR,
      profitINR,
      profitNPR,
      records: tickets,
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
