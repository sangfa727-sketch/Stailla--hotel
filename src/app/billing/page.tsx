"use client";

import { PageHeader, Section } from "@/components/ui";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const ROWS: DictKey[] = ["roomCharge", "extraServices", "deposit", "paid", "balance"];

export default function BillingPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="billing" />
      <Section titleKey="folioLayout">
        <dl>
          {ROWS.map((key) => (
            <div
              key={key}
              className="flex items-center justify-between gap-4 border-b border-[var(--border)] py-3 last:border-b-0"
            >
              <dt className="leading-relaxed">{t(key)}</dt>
              <dd className="font-semibold leading-relaxed">—</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {t("billingEmpty")} · {t("notConnectedNote")}
        </p>
      </Section>
    </>
  );
}
