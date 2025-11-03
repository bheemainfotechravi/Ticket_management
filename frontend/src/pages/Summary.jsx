import React, { useEffect, useState } from "react";
import { Calendar, RefreshCw, TrendingUp, Users, Wallet } from "lucide-react";

const Summary = () => {
  const [summary, setSummary] = useState(null);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch today’s summary
  const fetchSummary = async (customDate = "") => {
    setLoading(true);
    const endpoint = customDate
      ? `http://localhost:5000/api/summary/${customDate}`
      : "http://localhost:5000/api/summary/today";

    try {
      const res = await fetch(endpoint);
      const data = await res.json();
      if (data.success) setSummary(data);
      else alert("⚠️ No data found for this date");
    } catch (error) {
      console.error("Error fetching summary:", error);
      alert("Error fetching summary data!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        📊 Skating Park Daily Summary
      </h1>

      {/* 🔍 Date Filter */}
      <div className="flex justify-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter date (DD/MM/YYYY)"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border px-4 py-2 rounded-lg w-60 focus:outline-blue-500"
        />
        <button
          onClick={() => fetchSummary(date)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
        <button
          onClick={() => {
            setDate("");
            fetchSummary();
          }}
          className="bg-gray-500 text-white px-3 py-2 rounded-lg hover:bg-gray-600 flex items-center gap-1"
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-center text-gray-600 mt-10">Loading summary...</div>
      ) : summary ? (
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 📅 Date */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
            <Calendar className="text-blue-500 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Date</p>
            <p className="font-semibold text-lg">
              {summary.dateEN} / {summary.dateNP}
            </p>
          </div>

          {/* 👥 Total Visitors */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
            <Users className="text-green-500 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Total Visitors</p>
            <p className="font-bold text-2xl">{summary.totalVisitors}</p>
          </div>

          {/* 💵 Total Income */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
            <Wallet className="text-blue-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Total Income</p>
            <p className="font-bold text-xl">
              ₹{summary.totalIncomeINR} / ₨{summary.totalIncomeNPR}
            </p>
          </div>

          {/* 🛒 Total Expenses */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
            <TrendingUp className="text-red-500 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Total Expenses</p>
            <p className="font-bold text-xl">
              ₹{summary.totalExpensesINR} / ₨{summary.totalExpensesNPR}
            </p>
          </div>

          {/* 💰 Profit */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center col-span-full sm:col-span-2 lg:col-span-1">
            <TrendingUp className="text-green-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Remaining Profit</p>
            <p className="font-bold text-2xl text-green-700">
              ₹{summary.profitINR} / ₨{summary.profitNPR}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">No data to display.</p>
      )}
    </div>
  );
};

export default Summary;
