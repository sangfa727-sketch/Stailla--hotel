"use client";

import { MetricCard, PageHeader } from "@/components/ui";

export default function DashboardPage() {
  return (
    <>
      <PageHeader titleKey="dashboard" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <MetricCard labelKey="arrivals" />
        <MetricCard labelKey="departures" />
        <MetricCard labelKey="inHouse" />
        <MetricCard labelKey="vacantRooms" />
        <MetricCard labelKey="occupancy" />
        <MetricCard labelKey="todayRevenue" />
      </div>
    </>
  );
}
