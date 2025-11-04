import React, { useState, useEffect } from "react";
import NepaliDate from "nepali-date-converter";
import { motion } from "framer-motion";
import { BarChart3, Users, Wallet, Receipt } from "lucide-react";

const Summary = () => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [summary, setSummary] = useState({
    dateEN: "",
    dateNP: "",
    totalVisitors: 0,
    totalIncomeINR: 0,
    totalIncomeNPR: 0,
    totalExpensesINR: 0,
    totalExpensesNPR: 0,
    profitINR: 0,
    profitNPR: 0,
  });
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const convertToNepaliDate = (engDate) => {
    const date = new Date(engDate);
    const nepaliDate = new NepaliDate(date);
    return `${nepaliDate.getYear()}-${String(nepaliDate.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(nepaliDate.getDate()).padStart(2, "0")}`;
  };

  const fetchSummary = async (date) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`http://localhost:5000/api/summary/${date}`);
      const data = await response.json();
      if (response.ok) {
        const nepaliDate = convertToNepaliDate(date);
        setSummary({
          ...data,
          dateNP: nepaliDate,
        });
        const formattedTickets = (data.tickets || []).map((t) => ({
          ...t,
          expenses:
            typeof t.expenses === "string"
              ? t.expenses
                  .split(",")
                  .map((item) => {
                    const [name, cost] = item.split(": ₹");
                    return name && cost
                      ? { name: name.trim(), cost: cost.trim() }
                      : null;
                  })
                  .filter(Boolean)
              : Array.isArray(t.expenses)
              ? t.expenses
              : [],
        }));
        setTickets(formattedTickets);
      } else setError("Failed to load summary data");
    } catch (err) {
      setError("Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDate) fetchSummary(selectedDate);
  }, [selectedDate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6 md:p-10">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent drop-shadow-sm"
      >
        📊 Daily Summary Dashboard
      </motion.h1>

      {/* Date Picker */}
      <div className="flex justify-center mb-10">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="backdrop-blur-xl bg-white/70 p-5 rounded-2xl shadow-lg flex items-center gap-4 border border-blue-100"
        >
          <label className="font-semibold text-gray-700">Select Date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </motion.div>
      </div>

      {/* Loading & Error States */}
      {loading && <p className="text-center text-gray-500">Loading data...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          {/* Date Info */}
          <div className="text-center mb-8 text-gray-600">
            <p>
              📅 English Date: <strong>{summary.dateEN}</strong>
            </p>
            <p>
              🗓️ Nepali Date: <strong>{summary.dateNP}</strong>
            </p>
          </div>

          {/* Summary Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
          >
            {[
              {
                title: "Total Visitors",
                value: summary.totalVisitors,
                icon: <Users className="w-8 h-8 text-blue-500" />,
                color: "from-blue-50 to-blue-100",
              },
              {
                title: "Total Income",
                value: `₹${summary.totalIncomeINR} / ₨${summary.totalIncomeNPR}`,
                icon: <Wallet className="w-8 h-8 text-green-500" />,
                color: "from-green-50 to-green-100",
              },
              {
                title: "Total Expenses",
                value: `₹${summary.totalExpensesINR} / ₨${summary.totalExpensesNPR}`,
                icon: <Receipt className="w-8 h-8 text-red-500" />,
                color: "from-red-50 to-red-100",
              },
              {
                title: "Remaining Profit",
                value: `₹${summary.profitINR} / ₨${summary.profitNPR}`,
                icon: <BarChart3 className="w-8 h-8 text-purple-500" />,
                color: "from-purple-50 to-purple-100",
              },
            ].map((item, idx) => (
              <motion.div
                whileHover={{ y: -5, scale: 1.03 }}
                key={idx}
                className={`bg-gradient-to-br ${item.color} p-6 rounded-2xl shadow-md hover:shadow-xl transition-all text-center border border-gray-200 backdrop-blur-md`}
              >
                <div className="flex justify-center mb-3">{item.icon}</div>
                <h3 className="text-gray-600 font-semibold">{item.title}</h3>
                <p className="text-2xl font-bold mt-2 text-gray-800">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Ticket Summary Table */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-2">
              🎟️ Ticket Summary
            </h2>

            {tickets.length === 0 ? (
              <p className="text-center text-gray-500 py-6">
                No tickets found for this date.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-100">
                <table className="w-full text-sm md:text-base">
                  <thead className="bg-blue-100 text-blue-800">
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
                    {tickets.map((t, i) => (
                      <tr
                        key={t.id}
                        className="hover:bg-blue-50 transition-all border-b"
                      >
                        <td className="p-3">{i + 1}</td>
                        <td className="p-3 font-medium">{t.name}</td>
                        <td className="p-3">{t.type}</td>
                        <td className="p-3">
                          {t.expenses?.length > 0 ? (
                            <ul className="list-disc pl-5 text-gray-700 text-sm">
                              {t.expenses.map((e, idx) => (
                                <li key={idx}>
                                  {e.name}: ₹{e.cost}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            "—"
                          )}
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
            )}
          </motion.div>

          {/* Final Profit Summary */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-green-50 to-blue-50 mt-10 p-6 rounded-2xl text-center shadow-md border border-gray-200"
          >
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              📈 Final Profit Summary
            </h2>
            <p className="text-lg text-gray-600">
              Total Profit on {summary.dateEN}:{" "}
              <span className="font-bold text-purple-700">
                ₹{summary.profitINR} / ₨{summary.profitNPR}
              </span>
            </p>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default Summary;
