import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Printer,
  ArrowLeft,
  Download,
  History as HistoryIcon,
  Users,
  Wallet,
  Receipt,
  PiggyBank,
} from "lucide-react";

const History = () => {
  const dummyDates = [
    { dateEN: "2025-10-28", dateNP: "2082-07-12" },
    { dateEN: "2025-10-29", dateNP: "2082-07-13" },
    { dateEN: "2025-10-30", dateNP: "2082-07-14" },
  ];

  const dummyDetails = {
    dateEN: "2025-10-29",
    dateNP: "2082-07-13",
    totalVisitors: 45,
    totalIncomeINR: 9000,
    totalExpensesINR: 3000,
    profitINR: 6000,
    records: [
      {
        id: 1,
        name: "Ravi",
        type: "Male",
        expenses: [
          { name: "Snacks", cost: 50 },
          { name: "Locker", cost: 30 },
        ],
        totalINR: 200,
        totalNPR: 320,
        time: "10:00 AM",
      },
      {
        id: 2,
        name: "Neha",
        type: "Female",
        expenses: [
          { name: "Snacks", cost: 50 },
          { name: "Locker", cost: 30 },
        ],
        totalINR: 150,
        totalNPR: 240,
        time: "10:15 AM",
      },
      {
        id: 3,
        name: "Swati",
        type: "Female",
        expenses: [
          { name: "Snacks", cost: 50 },
          { name: "Locker", cost: 30 },
        ],
        totalINR: 1000,
        totalNPR: 1600,
        time: "12:00 PM",
      },
      {
        id: 4,
        name: "Ravi",
        type: "Male",
        expenses: [
          { name: "Snacks", cost: 50 },
          { name: "Locker", cost: 30 },
        ],
        totalINR: 2000,
        totalNPR: 3200,
        time: "3:00 PM",
      },
    ],
  };

  const [selectedDate, setSelectedDate] = useState(null);
  const handleSelectDate = (date) => setSelectedDate(date);
  const handleBack = () => setSelectedDate(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 p-6 md:p-10">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center mb-10 text-center"
      >
        <div className="flex items-center gap-3 mb-2">
          <HistoryIcon className="w-10 h-10 text-blue-600 drop-shadow" />
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
            History Dashboard
          </h1>
        </div>
        <p className="text-gray-600 text-lg">
          Analyze past tickets, expenses & profits in a single view 📊
        </p>
      </motion.div>

      {/* Show All Dates */}
      {!selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-100"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-blue-800 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-green-600" /> Available Dates
            </h2>
            <p className="text-gray-500 text-sm sm:text-base italic">
              Tap a date to view detailed reports 📅
            </p>
          </div>

          {/* Dates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {dummyDates.map((d, i) => (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                key={i}
                onClick={() => handleSelectDate(d.dateEN)}
                className="relative overflow-hidden p-6 bg-gradient-to-br from-blue-600 to-green-500 text-white rounded-2xl shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex flex-col items-center">
                  <p className="text-xl font-bold tracking-wide drop-shadow-sm">
                    📅 {d.dateEN}
                  </p>
                  <p className="text-sm mt-2 bg-white/20 px-3 py-1 rounded-full shadow-inner">
                    🗓️ {d.dateNP}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-300 to-blue-300 rounded-b-xl"></div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Details Section */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 mt-6 border border-gray-200"
          >
            {/* Action Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 bg-gray-100 px-5 py-2 rounded-xl hover:bg-gray-200 transition-all shadow-sm"
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </button>

              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 shadow-md transition-all">
                  <Printer className="w-5 h-5" /> Print
                </button>
                <button className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 shadow-md transition-all">
                  <Download className="w-5 h-5" /> Export
                </button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {[
                {
                  icon: <Users className="w-7 h-7 text-blue-600" />,
                  label: "Visitors",
                  value: dummyDetails.totalVisitors,
                  color: "blue",
                },
                {
                  icon: <Wallet className="w-7 h-7 text-green-600" />,
                  label: "Income",
                  value: `₹${dummyDetails.totalIncomeINR}`,
                  color: "green",
                },
                {
                  icon: <Receipt className="w-7 h-7 text-red-600" />,
                  label: "Expenses",
                  value: `₹${dummyDetails.totalExpensesINR}`,
                  color: "red",
                },
                {
                  icon: <PiggyBank className="w-7 h-7 text-yellow-600" />,
                  label: "Profit",
                  value: `₹${dummyDetails.profitINR}`,
                  color: "yellow",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className={`bg-${card.color}-50 border border-${card.color}-100 p-5 rounded-2xl shadow-sm text-center flex flex-col items-center hover:shadow-md transition-all`}
                >
                  {card.icon}
                  <p className={`text-sm text-${card.color}-600 font-medium mt-1`}>
                    {card.label}
                  </p>
                  <p
                    className={`text-2xl font-extrabold text-${card.color}-700 mt-1`}
                  >
                    {card.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white/60 backdrop-blur-md shadow-inner">
              <h3 className="text-lg font-semibold text-blue-700 mb-3 flex items-center gap-2 px-4 pt-4">
                🎟️ Ticket & Expense Summary
              </h3>
              <table className="w-full text-sm md:text-base border-separate border-spacing-y-1">
                <thead className="bg-gradient-to-r from-blue-100 to-green-100 text-blue-800">
                  <tr>
                    <th className="p-3 text-left">#</th>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Type</th>
                    <th className="p-3 text-left">Expenses</th>
                    <th className="p-3 text-left">Total (₹)</th>
                    <th className="p-3 text-left">Total (₨)</th>
                    <th className="p-3 text-left">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {dummyDetails.records.map((t, i) => (
                    <tr
                      key={t.id}
                      className="bg-white hover:bg-blue-50 transition-all border-b"
                    >
                      <td className="p-3">{i + 1}</td>
                      <td className="p-3 font-medium text-gray-700">{t.name}</td>
                      <td className="p-3 text-gray-600">{t.type}</td>
                      <td className="p-3">
                        <ul className="list-disc pl-5 text-gray-700 text-sm">
                          {t.expenses.map((e, idx) => (
                            <li key={idx}>
                              {e.name}: ₹{e.cost}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-3 text-green-700 font-semibold">
                        ₹{t.totalINR}
                      </td>
                      <td className="p-3 text-green-700 font-semibold">
                        ₨{t.totalNPR}
                      </td>
                      <td className="p-3 text-gray-600">{t.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default History;
