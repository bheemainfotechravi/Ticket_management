import React from "react";
import QRCode from "react-qr-code";

const PrintTicket = ({ ticket, onClose }) => {
  if (!ticket) return null;

  // English Date
  const englishDate = new Date().toLocaleDateString("en-GB");

  // Mock Nepali Date (you can replace this with API or library)
  const nepaliDate = "2082-06-29";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl"
        >
          ✕
        </button>

        {/* Ticket Layout */}
        <div className="text-center border-2 border-dashed border-gray-300 rounded-xl p-4">
          <h1 className="text-2xl font-bold text-blue-700 mb-2">
            🏞️ Skating Park Ticket
          </h1>
          <hr className="border-gray-300 mb-3" />

          {/* Ticket Details */}
          <div className="text-gray-800 space-y-1">
            <p className="font-medium">
              🎟️ Ticket ID:{" "}
              <span className="font-semibold text-gray-900">
                {String(ticket.id).padStart(3, "0")}
              </span>
            </p>
            <p>👤 Name: {ticket.name}</p>
            <p>👫 Type: {ticket.type}</p>
            <p>
              💰 Price: ₹{ticket.priceINR} (<span>₨{ticket.priceNPR}</span>)
            </p>
            <p>🕒 Time: {ticket.time}</p>
            <p>
              📅 Date: {englishDate} / <span>{nepaliDate}</span>
            </p>
          </div>

          {/* QR Code (optional) */}
          <div className="flex justify-center mt-4">
            <div className="bg-white p-2 border rounded-lg">
              <QRCode
                value={`TicketID-${ticket.id}-${ticket.name}`}
                size={80}
              />
            </div>
          </div>

          <hr className="my-3 border-gray-300" />
          <p className="text-sm text-gray-500 italic">
            Thank you for visiting! Stay safe and have fun 🎉
          </p>
        </div>

        {/* Print Button */}
        <div className="text-center mt-5">
          <button
            onClick={() => window.print()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            🖨️ Print Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrintTicket;
