"use client";

import { PageHeader, Section } from "@/components/ui";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const STEPS: DictKey[] = ["stepRoom", "stepGuest", "stepDeposit", "stepConfirm"];

export default function FrontDeskPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="frontDesk" />
      <Section titleKey="checkInFlow">
        <ol className="space-y-3">
          {STEPS.map((key, i) => (
            <li key={key} className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-bold text-[var(--accent)]"
              >
                {i + 1}
              </span>
              <span className="leading-relaxed">{t(key)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
          {t("notConnectedNote")}
        </p>
      </Section>
    </>
  );
}
