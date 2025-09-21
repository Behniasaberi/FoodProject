import React from "react";

export default function SaleOverview({ totalSales, todaySales }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-2">نمای کلی فروش</h2>
      <p className="text-gray-500 dark:text-gray-400">
        فروش امروز: <span className="font-bold">${todaySales}</span>
      </p>
      <p className="text-gray-500 dark:text-gray-400">
        مجموع فروش: <span className="font-bold">${totalSales}</span>
      </p>
    </div>
  );
}
