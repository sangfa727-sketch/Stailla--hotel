"use client";

import { EmptyState, PageHeader } from "@/components/ui";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const LEGEND: { key: DictKey; color: string }[] = [
  { key: "vacant", color: "#10B981" },
  { key: "occupied", color: "#3B82F6" },
  { key: "dirty", color: "#F59E0B" },
  { key: "maintenance", color: "#EF4444" },
];

export default function RoomsPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="rooms" />
      <div className="mb-4 flex flex-wrap gap-2">
        {LEGEND.map((item) => (
          <span
            key={item.key}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm leading-relaxed"
          >
            <span
              aria-hidden
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: item.color }}
            />
            {t(item.key)}
          </span>
        ))}
      </div>
      <EmptyState titleKey="roomsEmpty" />
    </>
  );
}
