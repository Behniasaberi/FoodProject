import React from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";

export default function DonutCard({ title = "سود کل", value = 100 }) {
  const data = {
    labels: ["سود", "باقی"],
    datasets: [
      {
        data: [value, 100 - value],
        backgroundColor: ["#6366F1", "#E5E7EB"],
        borderWidth: 0,
        cutout: "70%",
      },
    ],
  };
  const options = { plugins: { legend: { display: false } }, maintainAspectRatio: false };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-5">
      <h3 className="text-lg font-semibold mb-4">سفارش‌های اخیر</h3>
      <div className="flex items-center justify-center">
        <div className="w-40 h-40 relative">
          <Doughnut data={data} options={options} />
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="text-2xl font-extrabold">{value}</p>
              <p className="text-xs text-gray-500">{title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
