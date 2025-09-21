import React from "react";

export default function DailyTasks({ tasks = [] }) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">وظایف روزانه کارکنان</h2>
      <ul className="divide-y divide-gray-200">
        {tasks.map((t, index) => {
          const item = typeof t === "string" ? { label: t, count: null } : t;
          return (
            <li key={index} className="py-2 flex items-center justify-between">
              <span className="text-gray-700">{item.label}</span>
              {item.count != null && (
                <span className="font-semibold text-gray-900">{item.count}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
