"use client";

import { MetricCard, PageHeader } from "@/components/ui";
import type { IconName } from "@/components/icons";
import type { DictKey } from "@/lib/i18n";

const METRICS: { labelKey: DictKey; icon: IconName }[] = [
  { labelKey: "dailyReport", icon: "calendar" },
  { labelKey: "occupancy", icon: "chart" },
  { labelKey: "todayRevenue", icon: "wallet" },
  { labelKey: "revenueByType", icon: "bed" },
  { labelKey: "arrivals", icon: "login" },
  { labelKey: "departures", icon: "door" },
];

export default function ReportsPage() {
  return (
    <>
      <PageHeader titleKey="reports" icon="chart" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {METRICS.map((m, i) => (
          <MetricCard key={m.labelKey} labelKey={m.labelKey} icon={m.icon} index={i} />
        ))}
      </div>
    </>
  );
}
