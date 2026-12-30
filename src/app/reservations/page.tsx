"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui";
import { Icon } from "@/components/icons";
import { useShell } from "@/components/Providers";

export default function ReservationsPage() {
  const { t, lang } = useShell();
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [dir, setDir] = useState<0 | 1 | -1>(0);

  const { title, cells, todayKey } = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
    const monthNames =
      lang === "my"
        ? ["ဇန်နဝါရီ", "ဖေဖော်ဝါရီ", "မတ်", "ဧပြီ", "မေ", "ဇွန်", "ဇူလိုင်", "ဩဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ"]
        : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const title = `${monthNames[month]} ${year}`;
    const now = new Date();
    const todayKey =
      now.getFullYear() === year && now.getMonth() === month ? now.getDate() : -1;
    return { title, cells, todayKey };
  }, [cursor, lang]);

  const move = (delta: number) => {
    setDir(delta > 0 ? 1 : -1);
    setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));
  };

  const weekdays =
    lang === "my"
      ? ["နွေ", "လာ", "ဂါ", "ဟူး", "ကြာ", "သော", "နေ"]
      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <>
      <PageHeader titleKey="reservations" icon="calendar" />
      <section className="card rise overflow-hidden px-4 py-4 sm:px-5 sm:py-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={t("prevMonth")}
            className="pressable flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--border-strong)]"
          >
            <Icon name="chevronLeft" size={19} />
          </button>
          <h2 key={title} className="fade-in min-w-0 truncate text-center text-base font-bold leading-[1.8] tracking-tight sm:text-lg">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t("nextMonth")}
            className="pressable flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--border-strong)]"
          >
            <Icon name="chevronRight" size={19} />
          </button>
        </div>
        <div
          key={cursor.toISOString()}
          className={dir === 1 ? "cal-next" : dir === -1 ? "cal-prev" : undefined}
        >
          <div className="grid grid-cols-7 gap-1 text-center sm:gap-1.5">
            {weekdays.map((d) => (
              <div
                key={d}
                className="py-1 text-xs font-bold uppercase leading-[1.8] tracking-wider text-[var(--faint)]"
              >
                {d}
              </div>
            ))}
            {cells.map((day, i) => (
              <div
                key={i}
                className={`tnum relative flex min-h-12 flex-col items-center justify-start rounded-xl px-1 py-1.5 text-sm leading-[1.7] sm:min-h-16 ${
                  day === null
                    ? ""
                    : day === todayKey
                      ? "bg-[var(--accent-soft)] font-bold ring-1 ring-[var(--accent)]"
                      : "bg-[var(--surface-muted)] text-[var(--muted)]"
                }`}
              >
                {day ?? ""}
                {day !== null && day === todayKey ? (
                  <span className="today-dot mt-0.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-label={t("today")} />
                ) : null}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-center text-sm leading-[1.85] text-[var(--muted)]">
          {t("reservationsEmpty")} · {t("notConnectedNote")}
        </p>
      </section>
    </>
  );
}
