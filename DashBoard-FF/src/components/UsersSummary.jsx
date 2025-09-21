import React from "react";

export default function UsersSummary({
  total = 0,
  active = 0,
  deltaTotal = 0,
  deltaActive = 0,
}) {
  const delta = (v) => (
    <span
      className={`text-xs ${v >= 0 ? "text-emerald-600" : "text-rose-600"}`}
    >
      {v >= 0 ? `↑ ${v}` : `↓ ${Math.abs(v)}`}
    </span>
  );
  return (
    <div className="bg-white rounded-xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">کل کاربران</h3>
        <button className="text-gray-400 hover:text-gray-600">⋯</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
        <div className="p-4 flex items-center gap-3">
          <span className="text-xl">👤</span>
          <div>
            <div className="text-xl font-extrabold">
              {total.toLocaleString("fa-IR")}
            </div>
            {delta(deltaTotal)}
          </div>
        </div>
        <div className="p-4 flex items-center gap-3">
          <span className="text-xl">🟢</span>
          <div>
            <div className="text-xl font-extrabold">
              {active.toLocaleString("fa-IR")}
            </div>
            {delta(deltaActive)}
          </div>
        </div>
      </div>
    </div>
  );
}
