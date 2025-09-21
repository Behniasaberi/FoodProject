import React from "react";

export default function TrackTeam({ team = {} }) {
  const { chefs = 0, waiters = 0, cashiers = 0 } = team;
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">پیگیری تیم</h2>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-3 bg-purple-50 rounded">
          <p className="text-sm text-gray-500">سرآشپز</p>
          <p className="text-xl font-bold text-purple-700">{chefs}</p>
        </div>
        <div className="p-3 bg-blue-50 rounded">
          <p className="text-sm text-gray-500">گارسون</p>
          <p className="text-xl font-bold text-blue-700">{waiters}</p>
        </div>
        <div className="p-3 bg-green-50 rounded">
          <p className="text-sm text-gray-500">صندوقدار</p>
          <p className="text-xl font-bold text-green-700">{cashiers}</p>
        </div>
      </div>
    </div>
  );
}
