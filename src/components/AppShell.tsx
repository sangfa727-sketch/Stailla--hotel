"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useShell } from "./Providers";
import { Icon, type IconName } from "./icons";
import type { DictKey } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { SessionBanner, Toasts, useL } from "./kit";

interface NavItem {
  href: string;
  labelKey: DictKey;
  shortKey?: DictKey;
  icon: IconName;
}

const NAV: NavItem[] = [
  { href: "/", labelKey: "dashboard", shortKey: "navHome", icon: "dashboard" },
  { href: "/rooms", labelKey: "rooms", shortKey: "navRooms", icon: "bed" },
  { href: "/reservations", labelKey: "reservations", shortKey: "navBooking", icon: "calendar" },
  { href: "/front-desk", labelKey: "frontDesk", shortKey: "navFrontDesk", icon: "bell" },
  { href: "/guests", labelKey: "guests", icon: "guests" },
  { href: "/billing", labelKey: "billing", icon: "receipt" },
  { href: "/housekeeping", labelKey: "housekeeping", icon: "sparkle" },
  { href: "/reports", labelKey: "reports", icon: "chart" },
  { href: "/settings", labelKey: "settings", icon: "settings" },
  { href: "/staff", labelKey: "staff", icon: "staff" },
  { href: "/login", labelKey: "login", icon: "login" },
];

const PRIMARY = NAV.slice(0, 4);
const REST = NAV.slice(4);

function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-[0.85rem] bg-gradient-to-br from-[#10B981] via-[#0ea5a4] to-[#3B82F6] text-white shadow-[0_8px_20px_var(--accent-glow)]"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M5 20V11a7 7 0 0 1 14 0v9" />
        <path d="M9 20v-7a3 3 0 0 1 6 0v7" />
        <path d="M3 20h18" />
      </svg>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
    </span>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t, lang, setLang, theme, toggleTheme } = useShell();
  const { s: store } = useStore();
  const L = useL();
  const hotelName = store.settings.name;
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [moreOpen, setMoreOpen] = useState(false);
  const [toggleSpin, setToggleSpin] = useState(0);

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const moreActive = REST.some((i) => isActive(i.href));

  return (
    <div className="min-h-dvh">
      {/* Sidebar: tablet/desktop */}
      <aside className="glass fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[var(--border)] md:flex">
        <div className="flex items-center gap-3 px-5 pb-4 pt-6">
          <LogoMark />
          <div className="leading-[1.55]">
            <p className="font-bold tracking-tight">Stailla Hotel</p>
            <p className="eyebrow !text-[0.6rem]">Hotel Management</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label="Main">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`nav-pill pressable relative flex min-h-11 items-center gap-3 rounded-2xl px-3 py-2 leading-[1.8] ${
                  active
                    ? "nav-active bg-[var(--accent-soft)] font-semibold text-[var(--text)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                }`}
              >
                {active ? (
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-[var(--accent)] to-[var(--accent-2)] shadow-[0_0_10px_var(--accent-glow)]"
                  />
                ) : null}
                <span className="nav-icon-wrap flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <Icon name={item.icon} size={18} strokeWidth={active ? 2 : 1.7} />
                </span>
                <span className="min-w-0 truncate">{t(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>
        <p className="px-5 pb-5 text-xs leading-[1.8] text-[var(--faint)]">
          {hotelName || "Stailla Hotel"}
        </p>
      </aside>

      <div className="md:pl-64">
        {/* Top bar */}
        <header className="glass sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 md:hidden">
            <LogoMark size={34} />
            <p className="truncate font-bold leading-[1.6] tracking-tight">{hotelName || "Stailla Hotel"}</p>
          </div>
          <p className="hidden min-w-0 truncate text-sm leading-[1.8] text-[var(--muted)] md:block">
            {t("todayOverview")}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label={L("ရှာရန်","Search")}
              className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur hover:border-[var(--border-strong)]">
              <Icon name="search" size={18} className="text-[var(--accent)]" />
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === "my" ? "en" : "my")}
              className="pressable flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-semibold leading-[1.7] backdrop-blur hover:border-[var(--border-strong)]"
              aria-label="Language / ဘာသာစကား"
            >
              <Icon name="globe" size={16} className="text-[var(--accent)]" />
              <span key={lang} className="fade-in inline-block">
                {lang === "my" ? "EN" : "မြန်မာ"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                setToggleSpin((v) => v + 1);
              }}
              className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur hover:border-[var(--border-strong)]"
              aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            >
              <span key={toggleSpin} className="pop-in inline-flex text-[var(--accent)]">
                <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-32 pt-6 sm:px-6 md:pb-12">
          <SessionBanner />
          <div key={pathname} className="page-in">
            {children}
          </div>
        </main>
      </div>

      {/* More sheet (phone): backdrop + sheet above bottom nav, never covers it */}
      {moreOpen ? (
        <>
          <button
            type="button"
            aria-label={t("close")}
            onClick={() => setMoreOpen(false)}
            className="fade-in fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] md:hidden"
          />
          <div className="sheet-in fixed inset-x-3 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-50 md:hidden">
            <div className="card p-2.5 shadow-[var(--shadow)]">
              <div aria-hidden className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-[var(--border-strong)]" />
              <div className="grid grid-cols-2 gap-1">
                {REST.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`nav-pill pressable flex min-h-12 items-center gap-2.5 rounded-2xl px-3 py-2 leading-[1.8] ${
                        active
                          ? "nav-active bg-[var(--accent-soft)] font-semibold text-[var(--text)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      <span className="nav-icon-wrap flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                        <Icon name={item.icon} size={17} />
                      </span>
                      <span className="min-w-0 truncate">{t(item.labelKey)}</span>
                    </Link>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="pressable mt-1.5 min-h-11 w-full rounded-2xl bg-[var(--surface-muted)] px-3 py-2.5 font-semibold leading-[1.8]"
              >
                {t("close")}
              </button>
            </div>
          </div>
        </>
      ) : null}

      {/* Bottom nav: phone */}
      <nav
        className="glass fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Main"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 px-1.5 py-1.5">
          {PRIMARY.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`nav-pill pressable flex min-h-[3.4rem] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] leading-[1.55] ${
                  active
                    ? "nav-active font-semibold text-[var(--text)]"
                    : "text-[var(--muted)]"
                }`}
              >
                <span className="nav-icon-wrap flex h-8 w-11 items-center justify-center rounded-full">
                  <Icon name={item.icon} size={19} strokeWidth={active ? 2.05 : 1.7} />
                </span>
                <span className="max-w-full truncate">{t(item.shortKey ?? item.labelKey)}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            className={`nav-pill pressable flex min-h-[3.4rem] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] leading-[1.55] ${
              moreOpen || moreActive
                ? "nav-active font-semibold text-[var(--text)]"
                : "text-[var(--muted)]"
            }`}
          >
            <span className="nav-icon-wrap flex h-8 w-11 items-center justify-center rounded-full">
              <Icon name="more" size={19} />
            </span>
            <span>{t("more")}</span>
          </button>
        </div>
      </nav>

      {searchOpen ? (
        <div className="fixed inset-0 z-[70]">
          <button type="button" aria-label={t("close")} onClick={() => setSearchOpen(false)} className="fade-in absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
          <div className="sheet-in absolute inset-x-3 top-[max(1rem,env(safe-area-inset-top))] mx-auto max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--surface-solid)] p-4 shadow-[var(--shadow)]">
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder={L("Guest / အခန်း / Booking ရှာရန်","Search guest / room / booking")}
              className="min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.8] outline-none focus:border-[var(--accent)]" />
            <div className="mt-2 max-h-[55dvh] overflow-y-auto">
              {(() => {
                const q = query.trim().toLowerCase();
                if (!q) return <p className="px-2 py-3 text-sm leading-[1.8] text-[var(--muted)]">{L("အမည်၊ ဖုန်း၊ အခန်းနံပါတ် ရိုက်ရှာပါ","Type a name, phone or room number")}</p>;
                const guests = store.guests.filter(g => (g.name+" "+g.phone+" "+g.idDoc).toLowerCase().includes(q));
                const rooms = store.rooms.filter(r => r.number.toLowerCase().includes(q));
                const res = store.reservations.filter(r => { const g = store.guests.find(x=>x.id===r.guestId); const rm = store.rooms.find(x=>x.id===r.roomId); return ((g?.name||"")+" "+(rm?.number||"")).toLowerCase().includes(q); });
                if (!guests.length && !rooms.length && !res.length) return <p className="px-2 py-3 text-sm leading-[1.8] text-[var(--muted)]">{L("မတွေ့ပါ","No results")}</p>;
                const row = "pressable flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left leading-[1.8] hover:bg-[var(--surface-muted)]";
                return <>
                  {guests.map(g => <Link key={g.id} href="/guests" onClick={()=>setSearchOpen(false)} className={row}><span>{g.name}</span><span className="text-xs text-[var(--muted)]">Guest · {g.phone}</span></Link>)}
                  {rooms.map(r => <Link key={r.id} href="/rooms" onClick={()=>setSearchOpen(false)} className={row}><span>{L("အခန်း","Room")} {r.number}</span><span className="text-xs text-[var(--muted)]">{r.status}</span></Link>)}
                  {res.map(r => { const g=store.guests.find(x=>x.id===r.guestId); const rm=store.rooms.find(x=>x.id===r.roomId); return <Link key={r.id} href="/reservations" onClick={()=>setSearchOpen(false)} className={row}><span>{g?.name||"—"} · {L("အခန်း","Room")} {rm?.number||"—"}</span><span className="text-xs text-[var(--muted)]">{r.checkIn} → {r.checkOut}</span></Link>; })}
                </>;
              })()}
            </div>
          </div>
        </div>
      ) : null}
      <Toasts />
    </div>
  );
}
