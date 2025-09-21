import React from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";

export default function RevenuePie({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "سهم درآمد",
        data: data.values,
        backgroundColor: [
          "#4F46E5",
          "#22C55E",
          "#F59E0B",
          "#EF4444",
          "#06B6D4",
          "#8B5CF6",
          "#84CC16",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    layout: { padding: 0 },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow h-full">
      <h2 className="text-lg font-semibold mb-4">ترکیب درآمد</h2>
      <div className="flex justify-end items-start">
        <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60">
          <Pie data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
}
