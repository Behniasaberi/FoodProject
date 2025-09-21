import React from "react";

export default function RecentSales({ sales = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">فروش‌های اخیر</h3>
        <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-lg">
          امروز
        </span>
      </div>
      <ul className="space-y-4">
        {sales.map((s, i) => (
          <li key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden">
                {s.avatar && (
                  <img
                    src={s.avatar}
                    alt={s.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div>
                <p className="font-medium text-gray-800">{s.name}</p>
                <p className="text-xs text-gray-500">{s.time}</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-emerald-600">
              {s.amount}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
