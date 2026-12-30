"use client";

import type { CSSProperties, ReactNode } from "react";
import { useShell } from "./Providers";
import { ArchMotif, Icon, type IconName } from "./icons";
import type { DictKey } from "@/lib/i18n";

export function PageHeader({
  titleKey,
  icon,
}: {
  titleKey: DictKey;
  icon?: IconName;
}) {
  const { t } = useShell();
  return (
    <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="eyebrow">Stailla Hotel</p>
        <h1 className="mt-1 text-[1.65rem] font-bold leading-[1.45] tracking-tight sm:text-3xl">
          {t(titleKey)}
        </h1>
        <p className="mt-1 max-w-xl text-sm leading-[1.8] text-[var(--muted)]">
          {t("slice0Note")}
        </p>
      </div>
      <span className="inline-flex shrink-0 self-start sm:mt-1 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold leading-[1.7] text-[var(--muted)] backdrop-blur">
        <span aria-hidden className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
        {t("notConnected")}
      </span>
      {icon ? <span className="sr-only">{icon}</span> : null}
    </header>
  );
}

export function EmptyState({
  titleKey,
  index = 0,
}: {
  titleKey: DictKey;
  index?: number;
}) {
  const { t } = useShell();
  return (
    <div
      className="card rise flex flex-col items-center gap-2 overflow-hidden px-6 py-12 text-center"
      style={{ "--i": index } as CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(420px_120px_at_50%_0%,var(--accent-soft),transparent_70%)]"
      />
      <div className="float-slow relative text-[var(--accent)] opacity-80">
        <ArchMotif />
      </div>
      <p className="relative text-base font-semibold leading-[1.8]">{t(titleKey)}</p>
      <p className="relative max-w-md text-sm leading-[1.85] text-[var(--muted)]">
        {t("notConnectedNote")}
      </p>
    </div>
  );
}

const METRIC_TINTS = [
  "from-emerald-400/25 to-emerald-400/5 text-emerald-500",
  "from-sky-400/25 to-sky-400/5 text-sky-500",
  "from-violet-400/25 to-violet-400/5 text-violet-500",
  "from-amber-400/25 to-amber-400/5 text-amber-500",
  "from-teal-400/25 to-teal-400/5 text-teal-500",
  "from-rose-400/25 to-rose-400/5 text-rose-500",
];

export function MetricCard({
  labelKey,
  icon = "chart",
  index = 0,
}: {
  labelKey: DictKey;
  icon?: IconName;
  index?: number;
}) {
  const { t } = useShell();
  return (
    <div
      className="card rise group overflow-hidden px-4 py-4 sm:px-5"
      style={{ "--i": index } as CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-[var(--accent-soft)] opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between gap-3">
        <p className="min-w-0 text-sm font-medium leading-[1.8] text-[var(--muted)]">
          {t(labelKey)}
        </p>
        <span
          aria-hidden
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${METRIC_TINTS[index % METRIC_TINTS.length]}`}
        >
          <Icon name={icon} size={18} />
        </span>
      </div>
      <p className="tnum relative mt-2 text-[1.7rem] font-bold leading-[1.35] tracking-tight" aria-label="—">
        —
      </p>
    </div>
  );
}

export function Section({
  titleKey,
  icon,
  index = 0,
  children,
}: {
  titleKey: DictKey;
  icon?: IconName;
  index?: number;
  children: ReactNode;
}) {
  const { t } = useShell();
  return (
    <section
      className="card rise px-4 py-4 sm:px-5 sm:py-5"
      style={{ "--i": index } as CSSProperties}
    >
      <h2 className="mb-3.5 flex items-center gap-2.5 font-semibold leading-[1.8]">
        {icon ? (
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"
          >
            <Icon name={icon} size={17} />
          </span>
        ) : null}
        {t(titleKey)}
      </h2>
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
      <span className="mb-1.5 block text-sm font-medium leading-[1.8] text-[var(--muted)]">
        {t(labelKey)}
      </span>
      <input
        type={type}
        readOnly
        placeholder="—"
        className="min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.8] outline-none transition-colors placeholder:text-[var(--faint)]"
      />
    </label>
  );
}
