"use client";

import { EmptyState, PageHeader, Section } from "@/components/ui";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const ROLES: DictKey[] = ["owner", "manager", "frontDeskRole", "housekeepingRole"];

export default function StaffPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="staff" />
      <div className="space-y-4">
        <Section titleKey="roles">
          <div className="flex flex-wrap gap-2">
            {ROLES.map((key) => (
              <span
                key={key}
                className="rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-sm font-semibold leading-relaxed text-[var(--accent)]"
              >
                {t(key)}
              </span>
            ))}
          </div>
        </Section>
        <EmptyState titleKey="staffEmpty" />
      </div>
    </>
  );
}
