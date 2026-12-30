"use client";

import type { CSSProperties } from "react";
import { PageHeader, Section } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const STEPS: { key: DictKey; icon: IconName }[] = [
  { key: "stepRoom", icon: "bed" },
  { key: "stepGuest", icon: "guests" },
  { key: "stepDeposit", icon: "wallet" },
  { key: "stepConfirm", icon: "key" },
];

export default function FrontDeskPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="frontDesk" icon="bell" />
      <Section titleKey="checkInFlow" icon="bell">
        <ol className="relative space-y-1">
          <span
            aria-hidden
            className="absolute bottom-6 left-[1.65rem] top-6 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-strong)] to-transparent opacity-60"
          />
          {STEPS.map((step, i) => (
            <li
              key={step.key}
              className="rise relative flex items-center gap-4 rounded-2xl px-2 py-2.5"
              style={{ "--i": i } as CSSProperties}
            >
              <span
                aria-hidden
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-soft)] to-transparent text-[var(--accent)] ring-1 ring-[var(--border)]"
              >
                <Icon name={step.icon} size={20} />
                <span className="tnum absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#10B981] to-[#3B82F6] text-[11px] font-bold leading-none text-white shadow-[0_4px_10px_var(--accent-glow)]">
                  {i + 1}
                </span>
              </span>
              <span className="font-medium leading-[1.8]">{t(step.key)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-sm leading-[1.85]">
          {t("notConnectedNote")}
        </p>
      </Section>
    </>
  );
}
