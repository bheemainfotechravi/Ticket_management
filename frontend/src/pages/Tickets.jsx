import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Plus, Printer } from "lucide-react";
import QRCode from "react-qr-code";

// 🔹 Change this to your backend base URL
const API_URL = "http://localhost:5000/api/tickets";

const Tickets = () => {
  const [form, setForm] = useState({ name: "", type: "Male" });
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(false);

  const englishDate = new Date().toLocaleDateString("en-GB");
  const nepaliDate = "2082-06-29"; // For now, static (you can fetch this from backend if implemented)

  // 🧩 Fetch today's tickets
  const fetchTickets = async () => {
    try {
      const res = await fetch(`${API_URL}/today`);
      const data = await res.json();
      if (data.tickets) setTickets(data.tickets);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // 🧾 Add a new ticket
  const handleAddTicket = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Please enter visitor name.");

    const body = { name: form.name, type: form.type };

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (data.success) {
        alert("✅ Ticket added successfully!");
        setForm({ name: "", type: "Male" });
        fetchTickets(); // refresh tickets
      } else {
        alert("❌ Failed to add ticket");
      }
    } catch (err) {
      console.error("Error adding ticket:", err);
      alert("Server error!");
    } finally {
      setLoading(false);
    }
  };

  // 🖨️ Print specific ticket (fetch from backend)
  const handlePrint = async (ticket) => {
    try {
      const res = await fetch(`${API_URL}/print/${ticket.ticket_id || ticket.id}`);
      const data = await res.json();
      if (data.ticket) setSelectedTicket(data.ticket);
      else alert("Ticket not found");
    } catch (err) {
      console.error("Print error:", err);
    }
  };

  const closeModal = () => setSelectedTicket(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6 md:p-10">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-blue-700 drop-shadow-md">
          🎟️ Skating Park Tickets
        </h1>
        <p className="text-gray-600 mt-2 text-sm">
          Manage, generate, and print visitor tickets easily.
        </p>
      </header>

      {/* Add Ticket Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-lg bg-white/80 border border-gray-200 shadow-lg rounded-2xl p-6 mb-8"
      >
        <h2 className="text-lg font-semibold mb-5 flex items-center gap-2 text-blue-600">
          <Plus className="w-5 h-5" /> Add New Ticket
        </h2>
        <form
          onSubmit={handleAddTicket}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Visitor Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter visitor name"
              className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Ticket Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option>Male</option>
              <option>Female</option>
             
            </select>
          </div>

          <div className="flex justify-end md:justify-start items-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              {loading ? "Adding..." : <><Ticket className="w-5 h-5" /> Add Ticket</>}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Tickets Table */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold mb-5 text-blue-600 flex items-center gap-2">
          📅 Today’s Tickets
        </h2>

        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm text-gray-700">
            <thead className="bg-gradient-to-r from-blue-100 to-blue-200 text-gray-800">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Type</th>
                <th className="py-3 px-4 text-left">Price</th>
                <th className="py-3 px-4 text-left">Time</th>
                <th className="py-3 px-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length > 0 ? (
                tickets.map((t) => (
                  <tr key={t.id} className="border-b hover:bg-blue-50 transition-all">
                    <td className="py-3 px-4">{t.ticket_id || t.id}</td>
                    <td className="py-3 px-4 font-medium">{t.name}</td>
                    <td className="py-3 px-4">{t.type}</td>
                    <td className="py-3 px-4 font-semibold text-gray-800">
                      ₹{t.price_inr || t.priceINR}{" "}
                      <span className="text-gray-500">
                        (₨{t.price_npr || t.priceNPR})
                      </span>
                    </td>
                    <td className="py-3 px-4">{t.time}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handlePrint(t)}
                        className="bg-green-500 text-white px-4 py-1.5 rounded-lg hover:bg-green-600 flex items-center gap-1 transition"
                      >
                        <Printer className="w-4 h-4" /> Print
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500 italic">
                    No tickets yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Print Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm relative"
            >
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
              >
                ✕
              </button>

              <div className="text-center border border-dashed border-gray-300 rounded-xl p-4 bg-gradient-to-br from-white to-blue-50">
                <h1 className="text-2xl font-bold text-blue-700 mb-3">
                  🏞️ Skating Park Ticket
                </h1>
                <hr className="mb-3" />
                <div className="space-y-1 text-gray-800">
                  <p>🎟️ Ticket ID: <span className="font-semibold text-blue-600">{selectedTicket.ticket_id || selectedTicket.id}</span></p>
                  <p>👤 Name: {selectedTicket.name}</p>
                  <p>👫 Type: {selectedTicket.type}</p>
                  <p>💰 Price: ₹{selectedTicket.price_inr || selectedTicket.priceINR} (₨{selectedTicket.price_npr || selectedTicket.priceNPR})</p>
                  <p>🕒 Time: {selectedTicket.time}</p>
                  <p>📅 Date: {englishDate} / {nepaliDate}</p>
                </div>

                <div className="flex justify-center mt-4">
                  <div className="bg-white p-2 border rounded-lg shadow-sm">
                    <QRCode value={`Ticket-${selectedTicket.ticket_id || selectedTicket.id}-${selectedTicket.name}`} size={80} />
                  </div>
                </div>

                <p className="text-xs text-gray-500 italic mt-3">
                  Thank you for visiting! Have a great day 🎉
                </p>
              </div>

              <div className="text-center mt-5">
                <button
                  onClick={() => window.print()}
                  className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-2 rounded-lg shadow-md hover:scale-105 transition-transform"
                >
                  🖨️ Print Ticket
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tickets;

