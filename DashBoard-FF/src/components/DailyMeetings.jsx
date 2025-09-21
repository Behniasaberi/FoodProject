import React from "react";

export default function DailyMeetings({ meetings }) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">جلسات مدیران</h2>
      <ul className="divide-y divide-gray-200">
        {meetings.map((m, index) => (
          <li key={index} className="py-2">
            <p className="font-medium">{m.title}</p>
            <p className="text-sm text-gray-500">{m.time}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
