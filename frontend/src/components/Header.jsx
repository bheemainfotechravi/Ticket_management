import React from "react";

const Header = ({ dateEN, dateNP }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold text-blue-600">
        🏞️ Skating Park Dashboard
      </h1>
      <div className="text-right">
        <p className="text-gray-700 font-medium">📅 English: {dateEN}</p>
        <p className="text-gray-500 text-sm">📅 Nepali: {dateNP}</p>
      </div>
    </div>
  );
};

export default Header;
