import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Wallet, TrendingDown, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
   const navigate = useNavigate();
  const [summary, setSummary] = useState({
    dateEN: "2025-10-30",
    dateNP: "2082-07-13",
    totalVisitors: 40,
    totalIncomeINR: 8000,
    totalIncomeNPR: 12800,
    totalExpensesINR: 500,
    totalExpensesNPR: 800,
    profitINR: 7500,
    profitNPR: 12000,
  });

  const [tickets, setTickets] = useState([
    { id: 1, name: "Roshan", type: "Male", priceINR: 200, priceNPR: 320 },
    { id: 2, name: "Aarav", type: "Female", priceINR: 150, priceNPR: 240 },
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, item: "Snacks", costINR: 150, costNPR: 240 },
    { id: 2, item: "Medicine Spray", costINR: 300, costNPR: 480 },
  ]);

  const summaryCards = [
    {
      title: "Visitors",
      value: summary.totalVisitors,
      icon: <Users className="w-10 h-10 text-blue-500" />,
      color: "from-blue-100 to-blue-50",
    },
    {
      title: "Income",
      value: `₹${summary.totalIncomeINR} (₨${summary.totalIncomeNPR})`,
      icon: <Wallet className="w-10 h-10 text-green-500" />,
      color: "from-green-100 to-green-50",
    },
    {
      title: "Expenses",
      value: `₹${summary.totalExpensesINR} (₨${summary.totalExpensesNPR})`,
      icon: <TrendingDown className="w-10 h-10 text-red-500" />,
      color: "from-red-100 to-red-50",
    },
    {
      title: "Profit",
      value: `₹${summary.profitINR} (₨${summary.profitNPR})`,
      icon: <TrendingUp className="w-10 h-10 text-purple-500" />,
      color: "from-purple-100 to-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        
       <button
        onClick={() => navigate("/tickets")}
        className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 shadow-md transition-all"
      >
        + Add Ticket
      </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {summaryCards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className={`bg-gradient-to-br ${card.color} p-6 rounded-2xl shadow-lg h-44 flex flex-col justify-between items-start transition-all`}
          >
            <div className="flex justify-center items-center mb-3 bg-white p-3 rounded-xl shadow-sm">
              {card.icon}
            </div>
            <div>
              <h2 className="text-gray-600 font-medium">{card.title}</h2>
              <p className="text-2xl font-semibold mt-1 text-gray-800 leading-snug">
                {card.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tickets Table */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
        >
          <h2 className="text-xl font-semibold mb-5 text-gray-700 flex items-center gap-2">
            🎟️ Recent Tickets
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse overflow-hidden rounded-xl">
              <thead className="bg-blue-100 text-gray-700 text-sm uppercase">
                <tr>
                  <th className="py-3 px-4 text-left">ID</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Type</th>
                  <th className="py-3 px-4 text-left">Price</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-blue-50 border-b border-gray-100 transition-all"
                  >
                    <td className="py-3 px-4 text-gray-700">{t.id}</td>
                    <td className="py-3 px-4 text-gray-700">{t.name}</td>
                    <td className="py-3 px-4 text-gray-700">{t.type}</td>
                    <td className="py-3 px-4 text-gray-800 font-medium">
                      ₹{t.priceINR} <span className="text-gray-500">(₨{t.priceNPR})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Expenses Table */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
        >
          <h2 className="text-xl font-semibold mb-5 text-gray-700 flex items-center gap-2">
            💸 Recent Expenses
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse overflow-hidden rounded-xl">
              <thead className="bg-red-100 text-gray-700 text-sm uppercase">
                <tr>
                  <th className="py-3 px-4 text-left">ID</th>
                  <th className="py-3 px-4 text-left">Item</th>
                  <th className="py-3 px-4 text-left">Cost</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((e) => (
                  <tr
                    key={e.id}
                    className="hover:bg-red-50 border-b border-gray-100 transition-all"
                  >
                    <td className="py-3 px-4 text-gray-700">{e.id}</td>
                    <td className="py-3 px-4 text-gray-700">{e.item}</td>
                    <td className="py-3 px-4 text-gray-800 font-medium">
                      ₹{e.costINR}{" "}
                      <span className="text-gray-500">(₨{e.costNPR})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-12 text-sm">
        © 2025{" "}
        <span className="font-semibold text-blue-600">
          Skating Park Management
        </span>{" "}
        | Designed by{" "}
        <span className="text-gray-700 font-medium">Ravi Patel</span>
      </footer>
    </div>
  );
};

export default Dashboard;
