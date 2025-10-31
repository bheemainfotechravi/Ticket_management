import React from "react";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      <button
        onClick={() => navigate("/tickets")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl shadow-md"
      >
        ➕ Add Ticket
      </button>
      <button
        onClick={() => navigate("/expenses")}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md"
      >
        💸 Add Expense
      </button>
      <button
        onClick={() => navigate("/history")}
        className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-xl shadow-md"
      >
        📜 View History
      </button>
    </div>
  );
};

export default QuickActions;
