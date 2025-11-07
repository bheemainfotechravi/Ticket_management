// import React, { useState, useEffect } from "react";
// import NepaliDate from "nepali-date-converter";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Calendar,
//   ArrowLeft,
//   History as HistoryIcon,
//   Users,
//   Wallet,
//   Receipt,
//   PiggyBank,
//   Loader2,
// } from "lucide-react";

// const History = () => {
//   const [dates, setDates] = useState([]);
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [details, setDetails] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [loadingDates, setLoadingDates] = useState(true);

//   // 🟢 Fetch all history dates
//   useEffect(() => {
//     const fetchDates = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/history");
//         const data = await res.json();
//         if (data.success) setDates(data.history);
//       } catch (err) {
//         console.error("❌ Error fetching dates:", err);
//       } finally {
//         setLoadingDates(false);
//       }
//     };
//     fetchDates();
//   }, []);

//   // 🟡 Fetch detailed data for selected date
//   const handleSelectDate = async (dateEN) => {
//     setSelectedDate(dateEN);
//     setLoading(true);

//     try {
//       // Format date for backend (YYYY-MM-DD)
//       let formattedDate = dateEN;
//       if (dateEN.includes("/") && dateEN.split("/")[2].length === 4) {
//         const [day, month, year] = dateEN.split("/");
//         formattedDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
//       } else if (dateEN.includes("-") && dateEN.split("-")[0].length !== 4) {
//         const [day, month, year] = dateEN.split("-");
//         formattedDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
//       }

//       const res = await fetch(`http://localhost:5000/api/history/${formattedDate}`);
//       const data = await res.json();
//       if (data.success) setDetails(data);
//       else setDetails(null);
//     } catch (err) {
//       console.error("❌ Error fetching details:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBack = () => {
//     setSelectedDate(null);
//     setDetails(null);
//   };

//   return (
//     <div className="min-h-screen  p-6 md:p-10">
//       {/* Header */}
//       <motion.div
//         initial={{ y: -20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         className="flex flex-col items-center mb-10 text-center"
//       >
//         <div className="flex items-center gap-3 mb-2">
//           <HistoryIcon className="w-10 h-10 text-blue-600 drop-shadow" />
//           <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent uppercase">
//             History Dashboard
//           </h1>
//         </div>
        
//       </motion.div>

//       {/* Show All Dates */}
//       {!selectedDate && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-100"
//         >
//           <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
//             <h2 className="text-3xl font-bold text-blue-800 flex items-center gap-3">
//               <Calendar className="w-8 h-8 text-green-600" /> Available Dates
//             </h2>
           
//           </div>

//           {loadingDates ? (
//             <div className="flex justify-center py-10">
//               <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
//             </div>
//           ) : dates.length === 0 ? (
//             <p className="text-center text-gray-500 text-lg">
//               No history data found 😔
//             </p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//               {dates.map((d, i) => (
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.97 }}
//                   key={i}
//                   onClick={() => handleSelectDate(d.englishDate)}
//                   className="relative overflow-hidden p-6  bg-blue-600 text-white rounded-2xl shadow-lg hover:shadow-2xl transition-all group"
//                 >
//                   <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                   <div className="flex flex-col items-center">
//                     <p className="text-xl font-bold tracking-wide drop-shadow-sm">
//                       📅 {d.englishDate}
//                     </p>
//                     <p className="text-sm mt-2 bg-white/20 px-3 py-1 rounded-full shadow-inner">
//                       🗓️ {d.nepaliDate}
//                     </p>
//                   </div>
//                 </motion.button>
//               ))}
//             </div>
//           )}
//         </motion.div>
//       )}

//       {/* Details Section */}
//       <AnimatePresence>
//         {selectedDate && (
//           <motion.div
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 mt-6 border border-gray-200"
//           >
//             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
//               <button
//                 onClick={handleBack}
//                 className="flex items-center gap-2 bg-gray-100 px-5 py-2 rounded-xl hover:bg-gray-200 transition-all shadow-sm"
//               >
//                 <ArrowLeft className="w-5 h-5" /> Back
//               </button>
//               {details && (
//                 <h2 className="text-xl font-bold text-blue-700">
//                   Date: {details.dateEN} ({details.dateNP})
//                 </h2>
//               )}
//             </div>

//             {loading ? (
//               <div className="flex justify-center py-10">
//                 <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
//               </div>
//             ) : details ? (
//               <>
//                 {/* ✅ Summary Section */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
//                   {[
//                     {
//                       icon: <Users className="w-7 h-7 text-blue-600" />,
//                       label: "Total Visitors",
//                       value: `${details.totalVisitors}`,
//                       color: "blue",
//                     },
//                     {
//                       icon: <Wallet className="w-7 h-7 text-green-600" />,
//                       label: "Total Income",
//                       value: `₹${details.totalIncomeINR} / ₨${details.totalIncomeNPR}`,
//                       color: "green",
//                     },
//                     {
//                       icon: <Receipt className="w-7 h-7 text-red-600" />,
//                       label: "Total Expenses",
//                       value: `₹${details.totalExpensesINR} / ₨${details.totalExpensesNPR}`,
//                       color: "red",
//                     },
//                     {
//                       icon: <PiggyBank className="w-7 h-7 text-yellow-600" />,
//                       label: "Remaining Profit",
//                       value: `₹${details.profitINR} / ₨${details.profitNPR}`,
//                       color: "yellow",
//                     },
//                   ].map((card, i) => (
//                     <div
//                       key={i}
//                       className={`bg-${card.color}-50 border border-${card.color}-100 p-5 rounded-2xl shadow-sm text-center flex flex-col items-center hover:shadow-md transition-all`}
//                     >
//                       {card.icon}
//                       <p
//                         className={`text-sm text-${card.color}-600 font-medium mt-1`}
//                       >
//                         {card.label}
//                       </p>
//                       <p
//                         className={`text-xl font-extrabold text-${card.color}-700 mt-1`}
//                       >
//                         {card.value}
//                       </p>
//                     </div>
//                   ))}
//                 </div>

//                 {/* 🧾 Ticket Table */}
//                 <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white/60 backdrop-blur-md shadow-inner">
//                   <h3 className="text-lg font-semibold text-blue-700 mb-3 flex items-center gap-2 px-4 pt-4">
//                     🎟️ Ticket & Expense Summary
//                   </h3>
//                   <table className="w-full text-sm md:text-base border-separate border-spacing-y-1">
//                     <thead className="bg-gradient-to-r from-blue-100 to-green-100 text-blue-800">
//                       <tr>
//                         <th className="p-3 text-left">#</th>
//                         <th className="p-3 text-left">Name</th>
//                         <th className="p-3 text-left">Type</th>
//                         <th className="p-3 text-left">Expenses</th>
//                         <th className="p-3 text-left">Total (₹)</th>
//                         <th className="p-3 text-left">Total (₨)</th>
//                         <th className="p-3 text-left">Time</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {details.records.map((t, i) => (
//                         <tr
//                           key={t.id}
//                           className="bg-white hover:bg-blue-50 transition-all border-b"
//                         >
//                           <td className="p-3">{i + 1}</td>
//                           <td className="p-3 font-medium text-gray-700">{t.name}</td>
//                           <td className="p-3 text-gray-600">{t.type}</td>
//                           <td className="p-3">
//                             {Array.isArray(t.expenses) ? (
//                               <ul className="list-disc pl-5 text-gray-700 text-sm">
//                                 {t.expenses.map((e, idx) => (
//                                   <li key={idx}>
//                                     {e.name}: ₹{e.cost || e.amount || "—"}
//                                   </li>
//                                 ))}
//                               </ul>
//                             ) : (
//                               <span className="text-gray-500">—</span>
//                             )}
//                           </td>
//                           <td className="p-3 text-green-700 font-semibold">
//                             ₹{t.totalINR}
//                           </td>
//                           <td className="p-3 text-green-700 font-semibold">
//                             ₨{t.totalNPR}
//                           </td>
//                           <td className="p-3 text-gray-600">{t.time}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>

//                 {/* ✅ Final Profit Summary Section */}
//                 <motion.div
//                   whileHover={{ scale: 1.02 }}
//                   className="bg-gradient-to-r from-green-50 to-blue-50 mt-10 p-6 rounded-2xl text-center shadow-md border border-gray-200"
//                 >
//                   <h2 className="text-2xl font-bold text-gray-700 mb-2">
//                     📈 Total
//                   </h2>
//                   <p className="text-lg text-gray-600">
//                     Total {details.dateEN}:{" "}
//                     <span className="font-bold text-purple-700">
//                       ₹{details.profitINR} / ₨{details.profitNPR}
//                     </span>
//                   </p>
//                 </motion.div>
//               </>
//             ) : (
//               <p className="text-center text-gray-500 text-lg">
//                 No data found for this date 😔
//               </p>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default History;




import React, { useState, useEffect } from "react";
import NepaliDate from "nepali-date-converter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  ArrowLeft,
  History as HistoryIcon,
  Users,
  Wallet,
  Receipt,
  PiggyBank,
  Loader2,
} from "lucide-react";

const History = () => {
  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingDates, setLoadingDates] = useState(true);

  // 🧮 Convert English Date → Nepali Date
  const toNepaliDate = (engDate) => {
    try {
      let d, m, y;
      if (engDate.includes("/")) {
        const parts = engDate.split("/");
        if (parts[2].length === 4) [d, m, y] = parts;
        else [y, m, d] = parts;
      } else if (engDate.includes("-")) {
        const parts = engDate.split("-");
        if (parts[0].length === 4) [y, m, d] = parts;
        else [d, m, y] = parts;
      }
      const npDate = new NepaliDate(new Date(`${y}-${m}-${d}`));
      return npDate.format("YYYY-MM-DD");
    } catch {
      return engDate;
    }
  };

  // 🟢 Fetch all history dates
  useEffect(() => {
    const fetchDates = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/history");
        const data = await res.json();
        if (data.success) setDates(data.history);
      } catch (err) {
        console.error("❌ Error fetching dates:", err);
      } finally {
        setLoadingDates(false);
      }
    };
    fetchDates();
  }, []);

  // 🟡 Fetch detailed data for selected date
  const handleSelectDate = async (dateEN) => {
    setSelectedDate(dateEN);
    setLoading(true);
    try {
      let formattedDate = dateEN;
      if (dateEN.includes("/") && dateEN.split("/")[2].length === 4) {
        const [day, month, year] = dateEN.split("/");
        formattedDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
      } else if (dateEN.includes("-") && dateEN.split("-")[0].length !== 4) {
        const [day, month, year] = dateEN.split("-");
        formattedDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
      }

      const res = await fetch(`http://localhost:5000/api/history/${formattedDate}`);
      const data = await res.json();
      if (data.success) setDetails(data);
      else setDetails(null);
    } catch (err) {
      console.error("❌ Error fetching details:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedDate(null);
    setDetails(null);
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center mb-10 text-center"
      >
        <div className="flex items-center gap-3 mb-2">
          <HistoryIcon className="w-10 h-10 text-blue-600 drop-shadow" />
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent uppercase">
            History Dashboard
          </h1>
        </div>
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
          </div>

          {loadingDates ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
            </div>
          ) : dates.length === 0 ? (
            <p className="text-center text-gray-500 text-lg">No history data found 😔</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {dates.map((d, i) => (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  key={i}
                  onClick={() => handleSelectDate(d.englishDate)}
                  className="relative overflow-hidden p-6 bg-blue-600 text-white rounded-2xl shadow-lg hover:shadow-2xl transition-all group"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="flex flex-col items-center">
                    <p className="text-xl font-bold tracking-wide drop-shadow-sm">
                      📅 {d.englishDate}
                    </p>
                    <p className="text-sm mt-2 bg-white/20 px-3 py-1 rounded-full shadow-inner">
                      🗓️ {toNepaliDate(d.englishDate)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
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
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 bg-gray-100 px-5 py-2 rounded-xl hover:bg-gray-200 transition-all shadow-sm"
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </button>
              {details && (
                <h2 className="text-xl font-bold text-blue-700">
                  Date: {details.dateEN} ({toNepaliDate(details.dateEN)})
                </h2>
              )}
            </div>

            {loading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
              </div>
            ) : details ? (
              <>
                {/* ✅ Summary Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                  {[
                    {
                      icon: <Users className="w-7 h-7 text-blue-600" />,
                      label: "Total Visitors",
                      value: `${details.totalVisitors}`,
                      color: "blue",
                    },
                    {
                      icon: <Wallet className="w-7 h-7 text-green-600" />,
                      label: "Total Income",
                      value: `₹${details.totalIncomeINR} / ₨${details.totalIncomeNPR}`,
                      color: "green",
                    },
                    {
                      icon: <Receipt className="w-7 h-7 text-red-600" />,
                      label: "Total Expenses",
                      value: `₹${details.totalExpensesINR} / ₨${details.totalExpensesNPR}`,
                      color: "red",
                    },
                    {
                      icon: <PiggyBank className="w-7 h-7 text-yellow-600" />,
                      label: "Remaining Profit",
                      value: `₹${details.profitINR} / ₨${details.profitNPR}`,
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
                      <p className={`text-xl font-extrabold text-${card.color}-700 mt-1`}>
                        {card.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 🧾 Ticket Table */}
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
                      {details.records.map((t, i) => (
                        <tr key={t.id} className="bg-white hover:bg-blue-50 transition-all border-b">
                          <td className="p-3">{i + 1}</td>
                          <td className="p-3 font-medium text-gray-700">{t.name}</td>
                          <td className="p-3 text-gray-600">{t.type}</td>
                          <td className="p-3">
                            {Array.isArray(t.expenses) ? (
                              <ul className="list-disc pl-5 text-gray-700 text-sm">
                                {t.expenses.map((e, idx) => (
                                  <li key={idx}>
                                    {e.name}: ₹{e.cost || e.amount || "—"}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="p-3 text-green-700 font-semibold">₹{t.totalINR}</td>
                          <td className="p-3 text-green-700 font-semibold">₨{t.totalNPR}</td>
                          <td className="p-3 text-gray-600">{t.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* ✅ Final Profit Summary Section */}
                {/* <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-r from-green-50 to-blue-50 mt-10 p-6 rounded-2xl text-center shadow-md border border-gray-200"
                >
                  <h2 className="text-2xl font-bold text-gray-700 mb-2">📈 Total</h2>
                  <p className="text-lg text-gray-600">
                    Total {details.dateEN}:{" "}
                    <span className="font-bold text-purple-700">
                      ₹{details.profitINR} / ₨{details.profitNPR}
                    </span>
                  </p>
                </motion.div> */}
              </>
            ) : (
              <p className="text-center text-gray-500 text-lg">No data found for this date 😔</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default History;
