"use client";

import { EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/icons";
import { useShell } from "@/components/Providers";

export default function GuestsPage() {
  const { t } = useShell();
  return (
    <>
      <PageHeader titleKey="guests" icon="guests" />
      <label className="card rise mb-4 flex min-h-12 items-center gap-3 px-4 py-2">
        <Icon name="search" size={18} className="shrink-0 text-[var(--faint)]" />
        <input
          type="search"
          readOnly
          placeholder={t("searchGuests")}
          aria-label={t("searchGuests")}
          className="min-w-0 flex-1 bg-transparent leading-[1.8] outline-none placeholder:text-[var(--faint)]"
        />
      </label>
      <EmptyState titleKey="guestsEmpty" index={1} />
    </>
  );
}
