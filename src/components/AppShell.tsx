"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useShell } from "./Providers";
import type { DictKey } from "@/lib/i18n";

interface NavItem {
  href: string;
  labelKey: DictKey;
  shortKey?: DictKey;
  icon: string;
}

const NAV: NavItem[] = [
  { href: "/", labelKey: "dashboard", shortKey: "navHome", icon: "▦" },
  { href: "/rooms", labelKey: "rooms", shortKey: "navRooms", icon: "▤" },
  { href: "/reservations", labelKey: "reservations", shortKey: "navBooking", icon: "▦" },
  { href: "/front-desk", labelKey: "frontDesk", shortKey: "navFrontDesk", icon: "◎" },
  { href: "/guests", labelKey: "guests", icon: "◉" },
  { href: "/billing", labelKey: "billing", icon: "▧" },
  { href: "/housekeeping", labelKey: "housekeeping", icon: "✦" },
  { href: "/reports", labelKey: "reports", icon: "▥" },
  { href: "/settings", labelKey: "settings", icon: "⚙" },
  { href: "/staff", labelKey: "staff", icon: "◍" },
  { href: "/login", labelKey: "login", icon: "→" },
];

const PRIMARY = NAV.slice(0, 4);
const REST = NAV.slice(4);

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t, lang, setLang, theme, toggleTheme } = useShell();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="min-h-dvh">
      {/* Sidebar: tablet/desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-[var(--border)] bg-[var(--surface)] md:flex">
        <div className="flex items-center gap-3 px-5 py-5">
          <div
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] to-[#3B82F6] font-bold text-white"
          >
            S
          </div>
          <div className="leading-snug">
            <p className="font-bold">Stailla Hotel</p>
            <p className="text-xs text-[var(--muted)]">Slice 0</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 leading-relaxed transition-colors ${
                isActive(item.href)
                  ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                  : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
              }`}
            >
              <span aria-hidden className="w-5 text-center">
                {item.icon}
              </span>
              <span>{t(item.labelKey)}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="md:pl-60">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar)] px-4 py-3 backdrop-blur sm:px-6">
          <p className="font-bold leading-relaxed md:hidden">Stailla Hotel</p>
          <p className="hidden text-sm leading-relaxed text-[var(--muted)] md:block">
            {t("slice0Note")}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "my" ? "en" : "my")}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold leading-relaxed"
              aria-label="Language / ဘာသာစကား"
            >
              {lang === "my" ? "EN" : "မြန်မာ"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm leading-relaxed"
              aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-5 sm:px-6 md:pb-10">
          {children}
        </main>
      </div>

      {/* More sheet (phone): sits above bottom nav, never covers it */}
      {moreOpen && (
        <div className="fixed inset-x-3 bottom-24 z-40 md:hidden">
          <div className="card p-2 shadow-[var(--shadow)]">
            <div className="grid grid-cols-2 gap-1">
              {REST.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 leading-relaxed ${
                    isActive(item.href)
                      ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                      : "text-[var(--muted)]"
                  }`}
                >
                  <span aria-hidden>{item.icon}</span>
                  <span>{t(item.labelKey)}</span>
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              className="mt-1 w-full rounded-xl bg-[var(--surface-muted)] px-3 py-2.5 font-semibold leading-relaxed"
            >
              {t("close")}
            </button>
          </div>
        </div>
      )}

      {/* Bottom nav: phone */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)] pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="grid grid-cols-5">
          {PRIMARY.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMoreOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 px-1 py-2 text-[11px] leading-snug ${
                isActive(item.href)
                  ? "font-semibold text-[var(--accent)]"
                  : "text-[var(--muted)]"
              }`}
            >
              <span aria-hidden className="text-base leading-none">
                {item.icon}
              </span>
              <span className="max-w-full truncate">{t(item.shortKey ?? item.labelKey)}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            className={`flex flex-col items-center gap-0.5 px-1 py-2 text-[11px] leading-snug ${
              moreOpen ? "font-semibold text-[var(--accent)]" : "text-[var(--muted)]"
            }`}
          >
            <span aria-hidden className="text-base leading-none">
              ⋯
            </span>
            <span>{t("more")}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
