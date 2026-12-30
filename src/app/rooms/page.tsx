"use client";

import type { CSSProperties } from "react";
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
      <PageHeader titleKey="rooms" icon="bed" />
      <div className="mb-4 flex flex-wrap gap-2">
        {LEGEND.map((item, i) => (
          <span
            key={item.key}
            className="rise inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-sm font-medium leading-[1.8] backdrop-blur"
            style={{ "--i": i } as CSSProperties}
          >
            <span
              aria-hidden
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }}
            />
            {t(item.key)}
          </span>
        ))}
      </div>
      <EmptyState titleKey="roomsEmpty" index={2} />
    </>
  );
}
