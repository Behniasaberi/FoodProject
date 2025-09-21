import React from "react";

export default function GoalReview({ target, achieved }) {
  const percentage = (achieved / target) * 100;
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">مرور هدف روزانه</h2>
      <p>هدف: ${target}</p>
      <p>تحقق: ${achieved}</p>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mt-2">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {percentage.toFixed(1)}% پیشرفت
      </p>
    </div>
  );
}
