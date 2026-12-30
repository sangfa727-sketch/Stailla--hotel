"use client";

import { ReadonlyField } from "@/components/ui";
import { useShell } from "@/components/Providers";

export default function LoginPage() {
  const { t } = useShell();
  return (
    <div className="mx-auto max-w-md pt-6 sm:pt-12">
      <div className="card px-6 py-8">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <div
            aria-hidden
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10B981] to-[#3B82F6] text-xl font-bold text-white"
          >
            S
          </div>
          <h1 className="text-xl font-bold leading-relaxed">Stailla Hotel</h1>
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            {t("login")}
          </p>
        </div>
        <div className="space-y-4">
          <ReadonlyField labelKey="email" type="email" />
          <ReadonlyField labelKey="password" type="password" />
        </div>
        {/* No login button: auth backend is not connected yet (no fake action). */}
        <p className="mt-6 rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-center text-sm leading-relaxed">
          {t("loginNote")}
        </p>
      </div>
    </div>
  );
}
