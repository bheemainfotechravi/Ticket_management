import React from "react";

const DateDisplay = ({ dateEN, dateNP }) => {
  return (
    <div className="flex flex-col text-center mb-6">
      <h2 className="text-lg font-semibold text-gray-700">
        📅 English Date: {dateEN || "--"}
      </h2>
      <h3 className="text-md text-gray-500">🇳🇵 Nepali Date: {dateNP || "--"}</h3>
    </div>
  );
};

export default DateDisplay;
