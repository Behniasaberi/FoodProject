import React from "react";

export default function InventorySummary({ items = [] }) {
  const totalItems = items.length;
  const lowStock = items.filter((i) => i.stockStatus === "low").length;
  const outOfStock = items.filter((i) => i.stockStatus === "out").length;
  const totalValue = items.reduce((sum, i) => sum + (i.value || 0), 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        خلاصه موجودی
      </h3>
      <div className="space-y-3 text-gray-700 dark:text-gray-200">
        <div className="flex justify-between">
          <span>تعداد آیتم‌ها:</span>
          <span className="font-medium">{totalItems}</span>
        </div>
        <div className="flex justify-between">
          <span>کمبود موجودی:</span>
          <span className="font-medium text-orange-500">{lowStock}</span>
        </div>
        <div className="flex justify-between">
          <span>ناموجود:</span>
          <span className="font-medium text-red-500">{outOfStock}</span>
        </div>
        <div className="flex justify-between">
          <span>ارزش کل:</span>
          <span className="font-medium text-green-500">
            {totalValue.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
