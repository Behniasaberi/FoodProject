import React from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

export default function StatCard({
  icon,
  title,
  value,
  subtitle,
  color = "indigo",
  delta = 0,
  spark = [],
}) {
  const colorMap = {
    indigo: "bg-indigo-100 text-indigo-600",
    rose: "bg-rose-100 text-rose-600",
    emerald: "bg-emerald-100 text-emerald-600",
    amber: "bg-amber-100 text-amber-600",
    cyan: "bg-cyan-100 text-cyan-600",
    violet: "bg-violet-100 text-violet-600",
  };

  const sparkData = {
    labels: spark.map((_, i) => i + 1),
    datasets: [
      {
        data: spark,
        borderColor: "#6366F1",
        backgroundColor: "rgba(99,102,241,0.15)",
        tension: 0.4,
        pointRadius: 0,
        fill: true,
      },
    ],
  };
  const sparkOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  const deltaColor = delta >= 0 ? "text-emerald-600" : "text-rose-600";
  const deltaSign = delta >= 0 ? "+" : "";

  return (
    <div className="bg-white rounded-2xl shadow-soft p-5 relative overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl grid place-items-center ${colorMap[color]}`}
          >
            {icon}
          </div>
          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-extrabold tracking-tight">{value}</p>
            {subtitle && (
              <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
            )}
          </div>
        </div>
        <div
          className={`text-xs font-semibold ${deltaColor}`}
        >{`${deltaSign}${delta}%`}</div>
      </div>
      {!!spark.length && (
        <div className="h-12 mt-3">
          <Line data={sparkData} options={sparkOptions} />
        </div>
      )}
    </div>
  );
}
