import React from "react";

export default function CustomerStats({ todayCustomers, profit, loss }) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">آمار مشتری و سود</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-3 bg-blue-50 rounded">
          <p className="text-sm text-gray-500">مشتریان امروز</p>
          <p className="text-xl font-bold">{todayCustomers}</p>
        </div>
        <div className="p-3 bg-green-50 rounded">
          <p className="text-sm text-gray-500">سود</p>
          <p className="text-xl font-bold text-green-600">${profit}</p>
        </div>
        <div className="p-3 bg-red-50 rounded">
          <p className="text-sm text-gray-500">زیان</p>
          <p className="text-xl font-bold text-red-600">${loss}</p>
        </div>
      </div>
    </div>
  );
}
