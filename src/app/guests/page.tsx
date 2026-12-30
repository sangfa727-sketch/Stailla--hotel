"use client";

import { EmptyState, PageHeader } from "@/components/ui";
import { useShell } from "@/components/Providers";

export default function GuestsPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="guests" />
      <input
        type="search"
        readOnly
        placeholder={t("searchGuests")}
        aria-label={t("searchGuests")}
        className="mb-4 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 leading-relaxed outline-none"
      />
      <EmptyState titleKey="guestsEmpty" />
    </>
  );
}
