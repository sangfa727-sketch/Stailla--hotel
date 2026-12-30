"use client";

import { MetricCard, PageHeader } from "@/components/ui";
import type { IconName } from "@/components/icons";
import type { DictKey } from "@/lib/i18n";

const METRICS: { labelKey: DictKey; icon: IconName }[] = [
  { labelKey: "arrivals", icon: "login" },
  { labelKey: "departures", icon: "door" },
  { labelKey: "inHouse", icon: "guests" },
  { labelKey: "vacantRooms", icon: "bed" },
  { labelKey: "occupancy", icon: "chart" },
  { labelKey: "todayRevenue", icon: "wallet" },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader titleKey="dashboard" icon="dashboard" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {METRICS.map((m, i) => (
          <MetricCard key={m.labelKey} labelKey={m.labelKey} icon={m.icon} index={i} />
        ))}
      </div>
    </>
  );
}
