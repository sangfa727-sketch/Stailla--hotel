"use client";

import { ReadonlyField } from "@/components/ui";
import { Icon } from "@/components/icons";
import { useShell } from "@/components/Providers";

export default function LoginPage() {
  const { t } = useShell();
  return (
    <div className="mx-auto max-w-4xl pt-2 sm:pt-8">
      <div className="card rise grid overflow-hidden md:grid-cols-[1.05fr_1fr]">
        {/* Premium brand panel — CSS pattern only, no fake photo */}
        <div className="arch-pattern relative flex min-h-44 flex-col justify-end overflow-hidden px-6 py-6 text-white md:min-h-[30rem] md:px-8 md:py-8">
          <span
            aria-hidden
            className="float-slow absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/25 backdrop-blur"
          >
            <Icon name="key" size={22} />
          </span>
          <p className="eyebrow !text-emerald-300">Stailla Hotel</p>
          <p className="mt-1 max-w-xs text-2xl font-bold leading-[1.55] tracking-tight">
            {t("todayOverview")}
          </p>
          <p className="mt-1 max-w-xs text-sm leading-[1.85] text-white/75">
            {t("slice0Note")}
          </p>
        </div>
        <div className="px-6 py-7 sm:px-8 md:py-10">
          <h1 className="text-xl font-bold leading-[1.7] tracking-tight">{t("login")}</h1>
          <p className="mb-6 mt-1 text-sm leading-[1.85] text-[var(--muted)]">
            {t("notConnected")}
          </p>
          <div className="space-y-4">
            <ReadonlyField labelKey="email" type="email" />
            <ReadonlyField labelKey="password" type="password" />
          </div>
          {/* No login button: auth backend is not connected yet (no fake action). */}
          <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-[var(--accent-soft)] px-4 py-3.5 text-sm leading-[1.85]">
            <Icon name="clock" size={18} className="mt-1 shrink-0 text-[var(--accent)]" />
            <span>{t("loginNote")}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
