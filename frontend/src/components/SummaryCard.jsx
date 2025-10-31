import React from "react";

const SummaryCard = ({ title, valueINR, valueNPR, icon }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 flex flex-col justify-center items-center hover:shadow-xl transition">
      <div className="text-blue-500 text-3xl mb-2">{icon}</div>
      <h3 className="text-gray-700 text-lg font-semibold">{title}</h3>
      <p className="text-gray-900 text-xl font-bold mt-1">
        ₹{valueINR} <span className="text-sm text-gray-500">(₨{valueNPR})</span>
      </p>
    </div>
  );
};

export default SummaryCard;
