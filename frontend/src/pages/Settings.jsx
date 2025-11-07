import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Save, Loader2 } from "lucide-react";

const Settings = () => {
  const [settings, setSettings] = useState({
    male: "",
    female: "",
    conversionRate: "",
    currencyMode: "both",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // 🟢 Fetch Settings (GET API)
  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/settings/rate");
      const data = await res.json();

      if (data.success && data.settings) {
        setSettings({
          male: data.settings.male || "",
          female: data.settings.female || "",
          conversionRate: data.settings.conversionRate || "",
          currencyMode: data.settings.currencyMode || "both",
        });
      } else {
        setMessage("⚠️ Failed to load settings.");
      }
    } catch (err) {
      console.error("❌ Error fetching settings:", err);
      setMessage("Server error while loading settings.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // 🟡 Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  // 🔵 Save Settings (PUT API)
  const handleSave = async () => {
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/settings/rate", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = await res.json();

      if (data.success) {
        setMessage("✅ Settings updated successfully!");
      } else {
        setMessage("❌ Failed to update settings.");
      }
    } catch (err) {
      console.error("❌ Error updating settings:", err);
      setMessage("⚠️ Server error while saving settings.");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // 🌀 Loading Screen
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-10 h-10 text-blue-600" />
      </div>
    );
  }

  // 💡 UI
  return (
    <div className="min-h-screen  p-6 md:p-10">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center mb-10 text-center"
      >
        <div className="flex items-center gap-3 mb-2">
          <SettingsIcon className="w-10 h-10 text-blue-600 drop-shadow" />
          <h1 className="text-4xl md:text-5xl font-extrabold  text-blue-600">
            Settings Dashboard
          </h1>
        </div>
        
      </motion.div>

      {/* Settings Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-200 max-w-3xl mx-auto"
      >
        <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center uppercase">
          🎟️ Ticket Prices & Currency Settings
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {["male", "female"].map((type) => (
            <div key={type}>
              <label className="block text-gray-700 font-medium mb-1 capitalize">
                {type} Ticket (₹)
              </label>
              <input
                type="number"
                name={type}
                value={settings[type]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                placeholder={`Enter ${type} ticket price`}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {/* Conversion Rate */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              💱 Conversion Rate (1 INR = ? NPR)
            </label>
            <input
              type="number"
              name="conversionRate"
              value={settings.conversionRate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
              placeholder="Enter conversion rate"
            />
          </div>

          {/* Currency Mode */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              💰 Currency Mode
            </label>
            <select
              name="currencyMode"
              value={settings.currencyMode}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
            >
              <option value="inr">INR Only</option>
              <option value="npr">NPR Only</option>
              <option value="both">Both</option>
            </select>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-center mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl hover:bg-blue-700 transition-all shadow-md"
          >
            {saving ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" /> Saving...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" /> Save Settings
              </>
            )}
          </motion.button>
        </div>

        {/* Message */}
        {message && (
          <p className="text-center mt-5 text-sm font-medium text-green-700">
            {message}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default Settings;
