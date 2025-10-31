import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Wallet, Calculator } from "lucide-react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/expenses"; // ⚙️ Change if backend runs elsewhere

const Expenses = () => {
  const [form, setForm] = useState({ item: "", costINR: "" });
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch Today's Expenses from Backend
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/today`);
      setExpenses(res.data);
    } catch (err) {
      console.error("❌ Error fetching expenses:", err);
      alert("Failed to load expenses. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // 🔹 Add Expense to Backend
  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!form.item.trim() || !form.costINR)
      return alert("Please enter item and cost!");

    try {
      const res = await axios.post(`${API_BASE}/add`, {
        item: form.item,
        costINR: Number(form.costINR),
      });

      // ✅ Append new expense to list
      setExpenses([...expenses, res.data]);
      setForm({ item: "", costINR: "" });
    } catch (err) {
      console.error("❌ Error adding expense:", err);
      alert("Failed to add expense. Please check your API.");
    }
  };

  // 🔹 Calculate Totals
  const totalINR = expenses.reduce((acc, e) => acc + Number(e.costINR || 0), 0);
  const totalNPR = expenses.reduce((acc, e) => acc + Number(e.costNPR || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-6 md:p-10">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-emerald-700 drop-shadow-md">
          💸 Expense Tracker
        </h1>
        <p className="text-gray-600 mt-2 text-sm">
          Track and calculate all your daily expenses effortlessly.
        </p>
      </header>

      {/* Add Expense Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-lg bg-white/80 border border-gray-200 shadow-lg rounded-2xl p-6 mb-8"
      >
        <h2 className="text-lg font-semibold mb-5 flex items-center gap-2 text-emerald-600">
          <PlusCircle className="w-5 h-5" /> Add New Expense
        </h2>

        <form
          onSubmit={handleAddExpense}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Item Name
            </label>
            <input
              type="text"
              value={form.item}
              onChange={(e) => setForm({ ...form, item: e.target.value })}
              placeholder="Enter item (e.g., Snacks)"
              className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Cost (₹)
            </label>
            <input
              type="number"
              value={form.costINR}
              onChange={(e) => setForm({ ...form, costINR: e.target.value })}
              placeholder="Enter cost in INR"
              className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            />
          </div>

          <div className="flex justify-end items-end">
            <button
              type="submit"
              className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <Wallet className="w-5 h-5" /> Add Expense
            </button>
          </div>
        </form>
      </motion.div>

      {/* Expense Table */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold mb-5 text-emerald-600 flex items-center gap-2">
          📅 Today’s Expenses
        </h2>

        {loading ? (
          <p className="text-center text-gray-500 italic py-10">Loading...</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gradient-to-r from-emerald-100 to-emerald-200 text-gray-800">
                <tr>
                  <th className="py-3 px-4 text-left">ID</th>
                  <th className="py-3 px-4 text-left">Item</th>
                  <th className="py-3 px-4 text-left">Cost (₹)</th>
                  <th className="py-3 px-4 text-left">Cost (₨)</th>
                </tr>
              </thead>
              <tbody>
                {expenses.length > 0 ? (
                  expenses.map((e) => (
                    <tr
                      key={e.id}
                      className="border-b hover:bg-emerald-50 transition-all"
                    >
                      <td className="py-3 px-4">{e.id}</td>
                      <td className="py-3 px-4 font-medium">{e.item}</td>
                      <td className="py-3 px-4 font-semibold text-gray-800">
                        ₹{e.costINR}
                      </td>
                      <td className="py-3 px-4 text-gray-700">₨{e.costNPR}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-6 text-gray-500 italic"
                    >
                      No expenses added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Totals Section */}
        <div className="flex justify-end mt-5">
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-sm flex items-center gap-3">
            <Calculator className="w-6 h-6 text-emerald-600" />
            <div>
              <p className="text-gray-700 font-medium">
                Total Expense:{" "}
                <span className="font-semibold text-emerald-700">
                  ₹{totalINR.toFixed(2)} (₨{totalNPR.toFixed(2)})
                </span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-10 text-sm">
        © 2025 Skating Park Management | Designed by{" "}
        <span className="text-emerald-600 font-medium">Ravi Patel</span>
      </footer>
    </div>
  );
};

export default Expenses;

