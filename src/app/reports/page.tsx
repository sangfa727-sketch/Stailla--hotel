"use client";

import { MetricCard, PageHeader } from "@/components/ui";

export default function ReportsPage() {
  return (
    <>
      <PageHeader titleKey="reports" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <MetricCard labelKey="dailyReport" />
        <MetricCard labelKey="occupancy" />
        <MetricCard labelKey="todayRevenue" />
        <MetricCard labelKey="revenueByType" />
        <MetricCard labelKey="arrivals" />
        <MetricCard labelKey="departures" />
      </div>
    </>
  );
}
