import React from "react";

export default function WorkTimeline({ rows = [] }) {
  const months = ["فروردین", "اردیبهشت", "خرداد", "تیر"]; // نمونه کوتاه
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">خط زمانی</h3>
        <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg">
          امسال
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500">
              <th className="text-right font-medium py-2">بخش</th>
              {months.map((m, i) => (
                <th key={i} className="font-medium py-2 text-center">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="align-top">
            {rows.map((r, idx) => (
              <tr
                key={idx}
                className="border-t border-gray-100 dark:border-gray-700"
              >
                <td className="py-3 text-gray-600 dark:text-gray-300">
                  {r.label}
                </td>
                {months.map((_, i) => (
                  <td key={i} className="py-3">
                    {r.blocks[i] && (
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs text-white ${r.blocks[i]}`}
                      >
                        {r.texts[i]}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
