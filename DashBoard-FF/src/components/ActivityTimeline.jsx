import React from "react";

export default function ActivityTimeline({ items = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">فعالیت‌ها</h3>
        <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-lg">
          امروز
        </span>
      </div>
      <div className="relative">
        <div className="absolute top-0 bottom-0 right-3 w-px bg-gray-200" />
        <ul className="space-y-6">
          {items.map((it, idx) => (
            <li key={idx} className="relative pr-8">
              <span className="absolute right-1 top-1.5 w-3 h-3 rounded-full bg-indigo-500 shadow" />
              <div className="flex items-center justify-between">
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  {it.date}
                </span>
                <span className="text-xs text-gray-400">{it.timeAgo}</span>
              </div>
              <p className="mt-2 font-semibold text-gray-800">
                {it.title}
              </p>
              <p className="text-sm text-gray-500 line-clamp-1">
                {it.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
