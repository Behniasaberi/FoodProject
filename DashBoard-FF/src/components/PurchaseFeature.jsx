import React from "react";

export default function PurchaseFeature({
  todayPurchases = 0,
  totalPurchases = 0,
}) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-2">نمای کلی خرید</h2>
      <p className="text-gray-500 dark:text-gray-400">
        خریدهای امروز: <span className="font-bold">{todayPurchases}</span>
      </p>
      <p className="text-gray-500 dark:text-gray-400">
        مجموع خریدها: <span className="font-bold">{totalPurchases}</span>
      </p>
    </div>
  );
}
