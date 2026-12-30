"use client";

import type { ReactNode } from "react";
import { useShell } from "./Providers";
import type { DictKey } from "@/lib/i18n";

export function PageHeader({ titleKey }: { titleKey: DictKey }) {
  const { t } = useShell();
  return (
    <header className="mb-5">
      <h1 className="text-xl font-bold leading-relaxed sm:text-2xl">
        {t(titleKey)}
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
        {t("notConnected")} · {t("slice0Note")}
      </p>
    </header>
  );
}

export function EmptyState({ titleKey }: { titleKey: DictKey }) {
  const { t } = useShell();
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-12 text-center">
      <div
        aria-hidden
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-xl"
      >
        ◌
      </div>
      <p className="font-semibold leading-relaxed">{t(titleKey)}</p>
      <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
        {t("notConnectedNote")}
      </p>
    </div>
  );
}

export function MetricCard({ labelKey }: { labelKey: DictKey }) {
  const { t } = useShell();
  return (
    <div className="card px-4 py-4">
      <p className="text-sm leading-relaxed text-[var(--muted)]">
        {t(labelKey)}
      </p>
      <p className="mt-1 text-2xl font-bold leading-snug" aria-label="—">
        —
      </p>
    </div>
  );
}

export function Section({
  titleKey,
  children,
}: {
  titleKey: DictKey;
  children: ReactNode;
}) {
  const { t } = useShell();
  return (
    <section className="card px-4 py-4 sm:px-5">
      <h2 className="mb-3 font-semibold leading-relaxed">{t(titleKey)}</h2>
      {children}
    </section>
  );
}

export function ReadonlyField({
  labelKey,
  type = "text",
}: {
  labelKey: DictKey;
  type?: string;
}) {
  const { t } = useShell();
  return (
    <label className="block">
      <span className="mb-1 block text-sm leading-relaxed text-[var(--muted)]">
        {t(labelKey)}
      </span>
      <input
        type={type}
        readOnly
        placeholder="—"
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2.5 leading-relaxed outline-none"
      />
    </label>
  );
}
