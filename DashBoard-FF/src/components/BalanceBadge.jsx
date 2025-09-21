import React from "react";

export default function BalanceBadge({ monthly, yearly, savings }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-2">Balance</h2>
      <div className="flex gap-4">
        <div className="text-center">
          <p className="text-sm text-gray-500">Monthly</p>
          <p className="text-xl font-bold text-green-600">${monthly}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-500">Yearly</p>
          <p className="text-xl font-bold text-blue-600">${yearly}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-500">Savings</p>
          <p className="text-xl font-bold text-purple-600">${savings}</p>
        </div>
      </div>
    </div>
  );
}
