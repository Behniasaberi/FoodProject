import React from "react";
import {
  BalanceBadge,
  SaleOverview,
  PurchaseFeature,
  InventorySummary,
  RevenueChart,
  RevenuePie,
  PopularFoods,
  CustomerStats,
  DailyTasks,
  DailyMeetings,
  TrackTeam,
  OrderChart,
  GoalReview,
} from "../Components/index.js";
import StatCard from "../Components/StatCard.jsx";
import HeroWelcome from "../Components/HeroWelcome.jsx";
import DonutCard from "../Components/DonutCard.jsx";
import ActivityTimeline from "../Components/ActivityTimeline.jsx";
import RecentSales from "../Components/RecentSales.jsx";
import WorkTimeline from "../Components/WorkTimeline.jsx";
import UsersSummary from "../Components/UsersSummary.jsx";
import PaperNote from "../Components/PaperNote.jsx";

import { sampleData } from "../Components/data/sampleData.js";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header title and breadcrumb mimic */}
      <div>
        <h1 className="text-2xl font-extrabold mb-2">پیش‌فرض</h1>
        <p className="text-sm text-gray-500">داشبورد / پیش‌فرض</p>
      </div>

      {/* Row 0: Hero */}
      <HeroWelcome />

      {/* Row 1: Stats with sparkline + delta */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="خرید"
          value="۱۰,۰۰۰"
          subtitle="Purchase"
          color="rose"
          delta={4.6}
          spark={[8, 10, 9, 11, 12, 13, 12]}
          icon={<span className="text-2xl">🛒</span>}
        />
        <StatCard
          title="فروش"
          value="۴,۲۰۰"
          subtitle="Sales"
          color="violet"
          delta={1.2}
          spark={[6, 5, 7, 7, 8, 8, 9]}
          icon={<span className="text-2xl">🎟️</span>}
        />
        <StatCard
          title="نرخ خرید"
          value="۵,۷۰۰"
          subtitle="Purchase rate"
          color="emerald"
          delta={2.1}
          spark={[3, 4, 4, 5, 6, 6, 7]}
          icon={<span className="text-2xl">🧾</span>}
        />
        <StatCard
          title="سود"
          value="۶,۹۰۰"
          subtitle="Profit"
          color="amber"
          delta={-0.8}
          spark={[5, 6, 7, 7, 7, 8, 7]}
          icon={<span className="text-2xl">📈</span>}
        />
      </div>

      {/* Row 2: Balance + Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={sampleData.revenue} />
        </div>
        <DonutCard />
      </div>

      {/* Row 3: Secondary widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CustomerStats todayCustomers={150} profit={2000} loss={300} />
        <PopularFoods foods={sampleData.foods} />
        <DailyTasks tasks={sampleData.tasks} />
      </div>

      {/* Row 4: Meetings + Team */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DailyMeetings meetings={sampleData.meetings} />
        <TrackTeam team={sampleData.team} />
      </div>

      {/* Row 5: Activity / Recent Sales / Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ActivityTimeline items={sampleData.activity} />
        <RecentSales sales={sampleData.recentSales} />
        <WorkTimeline rows={sampleData.workTimeline} />
      </div>

      {/* Row 6: Users summary + PaperNote */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UsersSummary
            total={178098}
            active={178098}
            deltaTotal={+30.89}
            deltaActive={-88.89}
          />
        </div>
        <PaperNote />
      </div>

      {/* Row 7: Orders */}
      <OrderChart data={sampleData.orders} />
    </div>
  );
}
