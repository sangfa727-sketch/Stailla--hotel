"use client";

import type { CSSProperties } from "react";
import { EmptyState, PageHeader, Section } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const ROLES: { key: DictKey; icon: IconName }[] = [
  { key: "owner", icon: "key" },
  { key: "manager", icon: "chart" },
  { key: "frontDeskRole", icon: "bell" },
  { key: "housekeepingRole", icon: "sparkle" },
];

export default function StaffPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="staff" icon="staff" />
      <div className="space-y-4">
        <Section titleKey="roles" icon="staff">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {ROLES.map((role, i) => (
              <div
                key={role.key}
                className="rise flex flex-col items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-4"
                style={{ "--i": i } as CSSProperties}
              >
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"
                >
                  <Icon name={role.icon} size={19} />
                </span>
                <span className="font-semibold leading-[1.8]">{t(role.key)}</span>
              </div>
            ))}
          </div>
        </Section>
        <EmptyState titleKey="staffEmpty" index={2} />
      </div>
    </>
  );
}
