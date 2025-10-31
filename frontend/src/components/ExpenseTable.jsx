import React from "react";

const ExpenseTable = ({ expenses }) => {
  return (
    <div className="bg-white/80 backdrop-blur-lg p-5 rounded-2xl shadow-md overflow-x-auto">
      <h2 className="text-lg font-semibold mb-3 text-blue-800">💰 Today's Expenses</h2>
      <table className="min-w-full border-collapse text-left text-sm sm:text-base">
        <thead>
          <tr className="bg-blue-100 text-gray-700">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Item</th>
            <th className="p-2 border">Cost</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length ? (
            expenses.map((e) => (
              <tr key={e.id} className="hover:bg-blue-50 text-gray-700">
                <td className="p-2 border">{e.id}</td>
                <td className="p-2 border">{e.item}</td>
                <td className="p-2 border">{e.cost}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center p-4 text-gray-500">
                No expenses added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;
