import React, { useState } from "react";

const CurrencySwitcher = ({ onChange }) => {
  const [mode, setMode] = useState("both");

  const handleChange = (e) => {
    setMode(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="flex items-center gap-3 bg-white/60 backdrop-blur-lg p-3 rounded-xl shadow-md">
      <label className="text-gray-700 font-medium">💱 Currency:</label>
      <select
        value={mode}
        onChange={handleChange}
        className="p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 bg-white"
      >
        <option value="inr">INR (₹)</option>
        <option value="npr">NPR (₨)</option>
        <option value="both">Both</option>
      </select>
    </div>
  );
};

export default CurrencySwitcher;
