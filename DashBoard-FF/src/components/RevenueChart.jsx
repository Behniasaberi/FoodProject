import React from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

export default function RevenueChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "درآمد",
        data: data.values,
        borderColor: "#60A5FA",
        backgroundColor: "rgba(96, 165, 250, 0.25)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "rgba(0,0,0,0.05)" }, ticks: { stepSize: 2000 } },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">نمودار درآمد</h2>
      <div className="h-56 sm:h-64 md:h-72">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
