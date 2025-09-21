import React from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

export default function OrderChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "سفارش‌ها",
        data: data.values,
        backgroundColor: "#34D399",
        borderRadius: 6,
        barThickness: "flex",
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "rgba(0,0,0,0.05)" } },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">نمای کلی سفارش‌ها</h2>
      <div className="h-56 sm:h-64">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
