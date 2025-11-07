import db from "../config/db.js";

// 🟢 GET current settings
export const getSettings = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM settings LIMIT 1");
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Settings not found" });
    }
    res.json({ success: true, settings: rows[0] });
  } catch (err) {
    console.error("❌ Error fetching settings:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 🟡 UPDATE settings (Partial Update)
export const updateSettings = async (req, res) => {
  try {
    const { male, female, conversionRate, currencyMode } = req.body;

    // 🔹 Fetch current settings first
    const [rows] = await db.query("SELECT * FROM settings WHERE id = 1");
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Settings not found" });
    }

    const current = rows[0];

    // 🔹 Use existing values if not provided
    const newMale = male !== undefined && male !== "" ? male : current.male;
    const newFemale = female !== undefined && female !== "" ? female : current.female;
    const newConversionRate =
      conversionRate !== undefined && conversionRate !== ""
        ? conversionRate
        : current.conversionRate;
    const newCurrencyMode =
      currencyMode && ["inr", "npr", "both"].includes(currencyMode)
        ? currencyMode
        : current.currencyMode;

    // 🔹 Update in DB
    const sql = `
      UPDATE settings 
      SET male = ?, female = ?, conversionRate = ?, currencyMode = ? 
      WHERE id = 1
    `;
    await db.query(sql, [newMale, newFemale, newConversionRate, newCurrencyMode]);

    res.json({ success: true, message: "✅ Settings updated successfully" });
  } catch (err) {
    console.error("❌ Error updating settings:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
