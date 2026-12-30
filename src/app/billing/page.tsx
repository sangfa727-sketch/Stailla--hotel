"use client";

import { PageHeader } from "@/components/ui";
import { Icon } from "@/components/icons";
import { useShell } from "@/components/Providers";
import type { DictKey } from "@/lib/i18n";

const ROWS: DictKey[] = ["roomCharge", "extraServices", "deposit", "paid"];

export default function BillingPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="billing" icon="receipt" />
      <section className="card folio-paper rise mx-auto max-w-xl px-5 py-6 sm:px-7">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Stailla Hotel</p>
            <h2 className="mt-0.5 text-lg font-bold leading-[1.7]">{t("folioLayout")}</h2>
          </div>
          <span
            aria-hidden
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]"
          >
            <Icon name="receipt" size={21} />
          </span>
        </div>
        <dl>
          {ROWS.map((key) => (
            <div key={key}>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="leading-[1.8] text-[var(--muted)]">{t(key)}</dt>
                <dd className="tnum font-semibold leading-[1.8]">—</dd>
              </div>
              <div aria-hidden className="folio-rule" />
            </div>
          ))}
          <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl bg-[var(--accent-soft)] px-4 py-3.5">
            <dt className="font-bold leading-[1.8]">{t("balance")}</dt>
            <dd className="tnum text-lg font-bold leading-[1.6]">—</dd>
          </div>
        </dl>
        <p className="mt-4 text-center text-sm leading-[1.85] text-[var(--muted)]">
          {t("billingEmpty")} · {t("notConnectedNote")}
        </p>
      </section>
    </>
  );
}
