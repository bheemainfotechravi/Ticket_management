
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Plus, Printer, X, Ticket, Wallet } from "lucide-react";
// import QRCode from "react-qr-code";

// const Tickets = () => {
//   const [form, setForm] = useState({ name: "", type: "Male" });
//   const [expenses, setExpenses] = useState([{ name: "", cost: "" }]);
//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [previewMode, setPreviewMode] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [settings, setSettings] = useState({
//     male: 0,
//     female: 0,
//     conversionRate: 1.6,
//   });

//   const englishDate = new Date().toLocaleDateString("en-GB");
//   const nepaliDate = "2082-07-13";

//   // ✅ Fetch settings + today’s tickets
//   const fetchData = async () => {
//     try {
//       const [settingsRes, ticketsRes] = await Promise.all([
//         fetch("http://localhost:5000/api/settings/rate"),
//         fetch("http://localhost:5000/api/tickets/today"),
//       ]);

//       const settingsData = await settingsRes.json();
//       const ticketsData = await ticketsRes.json();

//       if (settingsData.success && settingsData.settings) {
//         setSettings(settingsData.settings);
//       }

//       if (ticketsData.success) {
//         const formatted = ticketsData.tickets.map((t) => ({
//           ...t,
//           expenses:
//             typeof t.expenses === "string"
//               ? t.expenses
//                   .split(",")
//                   .map((item) => {
//                     const [name, cost] = item.split(": ₹");
//                     return name && cost
//                       ? { name: name.trim(), cost: cost.trim() }
//                       : null;
//                   })
//                   .filter(Boolean)
//               : Array.isArray(t.expenses)
//               ? t.expenses
//               : [],
//         }));
//         setTickets(formatted);
//       }
//     } catch (err) {
//       console.error("❌ Error fetching data:", err);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // ✅ Dynamic prices & conversion rate
//   const conversionRate = Number(settings.conversionRate) || 1.6;
//   const ticketPrices = {
//     Male: Number(settings.male) || 200,
//     Female: Number(settings.female) || 150,
//   };

//   // ✅ Expense handling
//   const addExpenseField = () =>
//     setExpenses([...expenses, { name: "", cost: "" }]);

//   const removeExpenseField = (index) =>
//     setExpenses(expenses.filter((_, i) => i !== index));

//   const handleExpenseChange = (index, field, value) => {
//     const updated = [...expenses];
//     updated[index][field] = value;
//     setExpenses(updated);
//   };

//   // ✅ Add Ticket
//   const handleAddTicket = async () => {
//     if (!form.name.trim()) return alert("Please enter visitor name!");
//     setLoading(true);

//     const basePrice = ticketPrices[form.type];
//     const validExpenses = expenses.filter((e) => e.name && e.cost);
//     const totalExpense = validExpenses.reduce(
//       (sum, e) => sum + parseFloat(e.cost || 0),
//       0
//     );

//     const totalINR = basePrice + totalExpense;
//     const totalNPR = (totalINR * conversionRate).toFixed(2);

//     const newTicket = {
//       name: form.name,
//       type: form.type,
//       ticketPriceINR: basePrice,
//       totalINR,
//       totalNPR,
//       time: new Date().toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//       }),
//       englishDate,
//       nepaliDate,
//       expenses: validExpenses,
//     };

//     try {
//       const res = await fetch("http://localhost:5000/api/tickets/add", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(newTicket),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setForm({ name: "", type: "Male" });
//         setExpenses([{ name: "", cost: "" }]);
//         fetchData(); // Refresh tickets
//       }
//     } catch (err) {
//       console.error("❌ Error adding ticket:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Preview Ticket
//   const handlePreview = async (ticketId) => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/tickets/print/${ticketId}`
//       );
//       const data = await res.json();
//       if (data.success) {
//         const t = data.ticket;
//         const formatted =
//           typeof t.expenses === "string"
//             ? t.expenses
//                 .split(",")
//                 .map((item) => {
//                   const [name, cost] = item.split(": ₹");
//                   return name && cost
//                     ? { name: name.trim(), cost: cost.trim() }
//                     : null;
//                 })
//                 .filter(Boolean)
//             : Array.isArray(t.expenses)
//             ? t.expenses
//             : [];
//         setSelectedTicket({ ...t, expenses: formatted });
//         setPreviewMode(true);
//       }
//     } catch (err) {
//       console.error("❌ Error loading ticket:", err);
//     }
//   };

//   const closePreview = () => {
//     setPreviewMode(false);
//     setSelectedTicket(null);
//   };

//   const totalTickets = tickets.length;
//   const totalIncomeINR = tickets.reduce(
//     (sum, t) => sum + Number(t.totalINR || 0),
//     0
//   );
//   const totalIncomeNPR = (totalIncomeINR * conversionRate).toFixed(2);

//   return (
//     <div className="min-h-screen  p-4 md:p-10">
//       <motion.h1
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="text-4xl font-bold text-center mb-8 text-blue-800 uppercase"
//       >
//          Skating Park Ticket Management
//       </motion.h1>

//       {/* Add Ticket */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl mb-10 border border-blue-100"
//       >
//         <h2 className="text-xl font-semibold mb-4 text-blue-700 flex items-center gap-2">
//           <Ticket className="text-blue-500" /> Add New Ticket
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           <input
//             type="text"
//             placeholder="Visitor Name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             className="border rounded-lg px-3 py-2 focus:outline-blue-500"
//           />
//           <select
//             value={form.type}
//             onChange={(e) => setForm({ ...form, type: e.target.value })}
//             className="border rounded-lg px-3 py-2 focus:outline-blue-500"
//           >
//             <option value="Male">
//               Male - ₹{ticketPrices.Male} / ₨
//               {(ticketPrices.Male * conversionRate).toFixed(2)}
//             </option>
//             <option value="Female">
//               Female - ₹{ticketPrices.Female} / ₨
//               {(ticketPrices.Female * conversionRate).toFixed(2)}
//             </option>
//           </select>
//         </div>

//         {/* Expenses */}
//         <div className="mt-5">
//           <h3 className="font-medium mb-2 text-gray-700">
//             💰 Add Extra Expenses
//           </h3>
//           {expenses.map((exp, index) => (
//             <div
//               key={index}
//               className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3"
//             >
//               <input
//                 type="text"
//                 placeholder="Expense Name"
//                 value={exp.name}
//                 onChange={(e) =>
//                   handleExpenseChange(index, "name", e.target.value)
//                 }
//                 className="border rounded-lg px-3 py-2 focus:outline-blue-500"
//               />
//               <input
//                 type="number"
//                 placeholder="Cost (₹)"
//                 value={exp.cost}
//                 onChange={(e) =>
//                   handleExpenseChange(index, "cost", e.target.value)
//                 }
//                 className="border rounded-lg px-3 py-2 focus:outline-blue-500"
//               />
//               {expenses.length > 1 && (
//                 <button
//                   onClick={() => removeExpenseField(index)}
//                   className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
//                 >
//                   Remove
//                 </button>
//               )}
//             </div>
//           ))}
//           <button
//             onClick={addExpenseField}
//             className="mt-2 text-blue-600 text-sm hover:underline"
//           >
//             + Add More Expense
//           </button>
//         </div>

//         <button
//           onClick={handleAddTicket}
//           disabled={loading}
//           className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:opacity-90 flex items-center gap-2 transition-all"
//         >
//           {loading ? "Adding..." : <><Plus size={18} /> Add Ticket</>}
//         </button>
//       </motion.div>

//       {/* Tickets Table */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-blue-100"
//       >
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
//             <Wallet className="text-blue-500" /> Today’s Tickets
//           </h2>
//           <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
//             Total: {totalTickets}
//           </span>
//         </div>

//         {tickets.length === 0 ? (
//           <p className="text-center text-gray-500 py-6">No tickets yet.</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full border border-gray-200 text-left text-sm md:text-base">
//               <thead className="bg-blue-50">
//                 <tr>
//                   <th className="p-2 border-b">#</th>
//                   <th className="p-2 border-b">Name</th>
//                   <th className="p-2 border-b">Type</th>
//                   <th className="p-2 border-b">Expenses</th>
//                   <th className="p-2 border-b">Total ₹ / ₨</th>
//                   <th className="p-2 border-b">Time</th>
//                   <th className="p-2 border-b">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {tickets.map((t) => (
//                   <tr
//                     key={t.id}
//                     className="hover:bg-blue-50 transition-all border-b"
//                   >
//                     <td className="p-2">{t.id}</td>
//                     <td className="p-2">{t.name}</td>
//                     <td className="p-2">{t.type}</td>
//                     <td className="p-2">
//                       {t.expenses?.length > 0 ? (
//                         <ul className="list-disc pl-4 text-sm text-gray-700">
//                           {t.expenses.map((e, i) => (
//                             <li key={i}>
//                               {e.name}: ₹{e.cost}
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td className="p-2 font-semibold">
//                       ₹{t.totalINR} / ₨{t.totalNPR}
//                     </td>
//                     <td className="p-2">{t.time}</td>
//                     <td className="p-2">
//                       <button
//                         onClick={() => handlePreview(t.id)}
//                         className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-all flex items-center gap-1"
//                       >
//                         <Printer size={16} /> Print
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//                 <tr className="bg-blue-100 font-bold text-gray-800">
//                   <td colSpan="4" className="p-2 text-right">
//                     Total Income:
//                   </td>
//                   <td className="p-2">
//                     ₹{totalIncomeINR.toFixed(2)} / ₨{totalIncomeNPR}
//                   </td>
//                   <td colSpan="2"></td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         )}
//       </motion.div>

//       {/* Print Preview */}
//       <AnimatePresence>
//         {previewMode && selectedTicket && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-white flex items-center justify-center z-50 p-4"
//           >
//             <motion.div
//               initial={{ scale: 0.9 }}
//               animate={{ scale: 1 }}
//               className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md border relative"
//             >
//               <button
//                 onClick={closePreview}
//                 className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
//               >
//                 <X />
//               </button>

//               <div className="text-center border border-dashed p-4 rounded-xl">
//                 <h1 className="text-2xl font-bold text-blue-700 mb-2">
//                   🏞️ Skating Park Ticket
//                 </h1>
//                 <hr className="mb-3" />
//                 <p>🎟️ Ticket ID: {selectedTicket.id}</p>
//                 <p>👤 {selectedTicket.name}</p>
//                 <p>👫 Type: {selectedTicket.type}</p>
//                 <p>
//                   💰 Base: ₹{selectedTicket.ticketPriceINR} / ₨
//                   {(selectedTicket.ticketPriceINR * conversionRate).toFixed(2)}
//                 </p>

//                 {selectedTicket.expenses?.length > 0 && (
//                   <>
//                     <p className="font-semibold mt-2">💸 Expenses:</p>
//                     {selectedTicket.expenses.map((exp, i) => (
//                       <p key={i} className="text-sm">
//                         • {exp.name}: ₹{exp.cost} (₨
//                         {(exp.cost * conversionRate).toFixed(2)})
//                       </p>
//                     ))}
//                   </>
//                 )}

//                 <p className="font-bold mt-2">
//                   💵 Total: ₹{selectedTicket.totalINR} / ₨
//                   {selectedTicket.totalNPR}
//                 </p>
//                 <p>🕒 {selectedTicket.time}</p>
//                 <p>
//                   📅 {englishDate} / {nepaliDate}
//                 </p>
//                 <div className="flex justify-center mt-4">
//                   <QRCode value={`Ticket-${selectedTicket.id}`} size={80} />
//                 </div>
//                 <p className="text-xs text-gray-500 mt-3 italic">
//                   Thank you for visiting 🎉
//                 </p>
//               </div>

//               <div className="text-center mt-5">
//                 <button
//                   onClick={() => window.print()}
//                   className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all"
//                 >
//                   🖨️ Print Ticket
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Tickets;


import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Printer, X, Ticket, Wallet } from "lucide-react";
import QRCode from "react-qr-code";

const Tickets = () => {
  const [form, setForm] = useState({ name: "", type: "Male" });
  const [expenses, setExpenses] = useState([{ name: "", cost: "" }]);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    male: 0,
    female: 0,
    conversionRate: 1.6,
  });

  const englishDate = new Date().toLocaleDateString("en-GB");
  const nepaliDate = "2082-07-13";

  // ✅ Fetch settings + today’s tickets (initial only)
  const fetchData = async () => {
    try {
      const [settingsRes, ticketsRes] = await Promise.all([
        fetch("http://localhost:5000/api/settings/rate"),
        fetch("http://localhost:5000/api/tickets/today"),
      ]);

      const settingsData = await settingsRes.json();
      const ticketsData = await ticketsRes.json();

      if (settingsData.success && settingsData.settings) {
        setSettings(settingsData.settings);
      }

      if (ticketsData.success) {
        const formatted = ticketsData.tickets.map((t) => ({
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
        setTickets(formatted);
      }
    } catch (err) {
      console.error("❌ Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Dynamic prices & conversion rate
  const conversionRate = Number(settings.conversionRate) || 1.6;
  const ticketPrices = {
    Male: Number(settings.male) || 200,
    Female: Number(settings.female) || 150,
  };

  // ✅ Expense handling
  const addExpenseField = () =>
    setExpenses([...expenses, { name: "", cost: "" }]);

  const removeExpenseField = (index) =>
    setExpenses(expenses.filter((_, i) => i !== index));

  const handleExpenseChange = (index, field, value) => {
    const updated = [...expenses];
    updated[index][field] = value;
    setExpenses(updated);
  };

  // ✅ Add Ticket (faster – no refetch delay)
  const handleAddTicket = async () => {
    if (!form.name.trim()) return alert("Please enter visitor name!");
    setLoading(true);

    const basePrice = ticketPrices[form.type];
    const validExpenses = expenses.filter((e) => e.name && e.cost);
    const totalExpense = validExpenses.reduce(
      (sum, e) => sum + parseFloat(e.cost || 0),
      0
    );

    const totalINR = basePrice + totalExpense;
    const totalNPR = (totalINR * conversionRate).toFixed(2);

    const newTicket = {
      name: form.name,
      type: form.type,
      ticketPriceINR: basePrice,
      totalINR,
      totalNPR,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      englishDate,
      nepaliDate,
      expenses: validExpenses,
    };

    try {
      const res = await fetch("http://localhost:5000/api/tickets/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTicket),
      });
      const data = await res.json();
      if (data.success) {
        // 🟢 Instant UI update (no delay)
        const newTicketWithId = {
          ...newTicket,
          id: data.ticketId,
        };
        setTickets((prev) => [newTicketWithId, ...prev]);

        // Reset form
        setForm({ name: "", type: "Male" });
        setExpenses([{ name: "", cost: "" }]);
      }
    } catch (err) {
      console.error("❌ Error adding ticket:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Preview Ticket
  const handlePreview = async (ticketId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/tickets/print/${ticketId}`
      );
      const data = await res.json();
      if (data.success) {
        const t = data.ticket;
        const formatted =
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
            : [];
        setSelectedTicket({ ...t, expenses: formatted });
        setPreviewMode(true);
      }
    } catch (err) {
      console.error("❌ Error loading ticket:", err);
    }
  };

  const closePreview = () => {
    setPreviewMode(false);
    setSelectedTicket(null);
  };

  const totalTickets = tickets.length;
  const totalIncomeINR = tickets.reduce(
    (sum, t) => sum + Number(t.totalINR || 0),
    0
  );
  const totalIncomeNPR = (totalIncomeINR * conversionRate).toFixed(2);

  return (
    <div className="min-h-screen p-4 md:p-10">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-8 text-blue-800 uppercase"
      >
        Skating Park Ticket Management
      </motion.h1>

      {/* Add Ticket */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl mb-10 border border-blue-100"
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-700 flex items-center gap-2">
          <Ticket className="text-blue-500" /> Add New Ticket
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Visitor Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border rounded-lg px-3 py-2 focus:outline-blue-500"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="border rounded-lg px-3 py-2 focus:outline-blue-500"
          >
            <option value="Male">
              Male - ₹{ticketPrices.Male} / ₨
              {(ticketPrices.Male * conversionRate).toFixed(2)}
            </option>
            <option value="Female">
              Female - ₹{ticketPrices.Female} / ₨
              {(ticketPrices.Female * conversionRate).toFixed(2)}
            </option>
          </select>
        </div>

        {/* Expenses */}
        <div className="mt-5">
          <h3 className="font-medium mb-2 text-gray-700">💰 Add Extra Expenses</h3>
          {expenses.map((exp, index) => (
            <div
              key={index}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3"
            >
              <input
                type="text"
                placeholder="Expense Name"
                value={exp.name}
                onChange={(e) =>
                  handleExpenseChange(index, "name", e.target.value)
                }
                className="border rounded-lg px-3 py-2 focus:outline-blue-500"
              />
              <input
                type="number"
                placeholder="Cost (₹)"
                value={exp.cost}
                onChange={(e) =>
                  handleExpenseChange(index, "cost", e.target.value)
                }
                className="border rounded-lg px-3 py-2 focus:outline-blue-500"
              />
              {expenses.length > 1 && (
                <button
                  onClick={() => removeExpenseField(index)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            onClick={addExpenseField}
            className="mt-2 text-blue-600 text-sm hover:underline"
          >
            + Add More Expense
          </button>
        </div>

        <button
          onClick={handleAddTicket}
          disabled={loading}
          className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:opacity-90 flex items-center gap-2 transition-all"
        >
          {loading ? "Adding..." : <><Plus size={18} /> Add Ticket</>}
        </button>
      </motion.div>

      {/* Tickets Table */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-blue-100"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
            <Wallet className="text-blue-500" /> Today’s Tickets
          </h2>
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
            Total: {totalTickets}
          </span>
        </div>

        {tickets.length === 0 ? (
          <p className="text-center text-gray-500 py-6">No tickets yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-left text-sm md:text-base">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-2 border-b">#</th>
                  <th className="p-2 border-b">Name</th>
                  <th className="p-2 border-b">Type</th>
                  <th className="p-2 border-b">Expenses</th>
                  <th className="p-2 border-b">Total ₹ / ₨</th>
                  <th className="p-2 border-b">Time</th>
                  <th className="p-2 border-b">Action</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t.id} className="hover:bg-blue-50 transition-all border-b">
                    <td className="p-2">{t.id}</td>
                    <td className="p-2">{t.name}</td>
                    <td className="p-2">{t.type}</td>
                    <td className="p-2">
                      {t.expenses?.length > 0 ? (
                        <ul className="list-disc pl-4 text-sm text-gray-700">
                          {t.expenses.map((e, i) => (
                            <li key={i}>
                              {e.name}: ₹{e.cost}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="p-2 font-semibold">
                      ₹{t.totalINR} / ₨{t.totalNPR}
                    </td>
                    <td className="p-2">{t.time}</td>
                    <td className="p-2">
                      <button
                        onClick={() => handlePreview(t.id)}
                        className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-all flex items-center gap-1"
                      >
                        <Printer size={16} /> Print
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-blue-100 font-bold text-gray-800">
                  <td colSpan="4" className="p-2 text-right">
                    Total Income:
                  </td>
                  <td className="p-2">
                    ₹{totalIncomeINR.toFixed(2)} / ₨{totalIncomeNPR}
                  </td>
                  <td colSpan="2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Print Preview */}
      <AnimatePresence>
        {previewMode && selectedTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md border relative"
            >
              <button
                onClick={closePreview}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              >
                <X />
              </button>

              <div className="text-center border border-dashed p-4 rounded-xl">
                <h1 className="text-2xl font-bold text-blue-700 mb-2">
                  🏞️ Skating Park Ticket
                </h1>
                <hr className="mb-3" />
                <p>🎟️ Ticket ID: {selectedTicket.id}</p>
                <p>👤 {selectedTicket.name}</p>
                <p>👫 Type: {selectedTicket.type}</p>
                <p>
                  💰 Base: ₹{selectedTicket.ticketPriceINR} / ₨
                  {(selectedTicket.ticketPriceINR * conversionRate).toFixed(2)}
                </p>

                {selectedTicket.expenses?.length > 0 && (
                  <>
                    <p className="font-semibold mt-2">💸 Expenses:</p>
                    {selectedTicket.expenses.map((exp, i) => (
                      <p key={i} className="text-sm">
                        • {exp.name}: ₹{exp.cost} (₨
                        {(exp.cost * conversionRate).toFixed(2)})
                      </p>
                    ))}
                  </>
                )}

                <p className="font-bold mt-2">
                  💵 Total: ₹{selectedTicket.totalINR} / ₨
                  {selectedTicket.totalNPR}
                </p>
                <p>🕒 {selectedTicket.time}</p>
                <p>
                  📅 {englishDate} / {nepaliDate}
                </p>
                <div className="flex justify-center mt-4">
                  <QRCode value={`Ticket-${selectedTicket.id}`} size={80} />
                </div>
                <p className="text-xs text-gray-500 mt-3 italic">
                  Thank you for visiting 🎉
                </p>
              </div>

              <div className="text-center mt-5">
                <button
                  onClick={() => window.print()}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all"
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
