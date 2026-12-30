"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui";
import { useShell } from "@/components/Providers";

export default function ReservationsPage() {
  const { t, lang } = useShell();
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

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
    const title = cursor.toLocaleDateString(lang === "my" ? "my-MM" : "en-US", {
      month: "long",
      year: "numeric",
    });
    const now = new Date();
    const todayKey =
      now.getFullYear() === year && now.getMonth() === month
        ? now.getDate()
        : -1;
    return { title, cells, todayKey };
  }, [cursor, lang]);

  const move = (delta: number) =>
    setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));

  const weekdays =
    lang === "my"
      ? ["နွေ", "လာ", "ဂါ", "ဟူး", "ကြာ", "သော", "နေ"]
      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <>
      <PageHeader titleKey="reservations" />
      <section className="card px-4 py-4 sm:px-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={t("prevMonth")}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 leading-relaxed"
          >
            ←
          </button>
          <h2 className="text-center font-semibold leading-relaxed">{title}</h2>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t("nextMonth")}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 leading-relaxed"
          >
            →
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {weekdays.map((d) => (
            <div
              key={d}
              className="py-1 text-xs font-semibold leading-relaxed text-[var(--muted)]"
            >
              {d}
            </div>
          ))}
          {cells.map((day, i) => (
            <div
              key={i}
              className={`flex min-h-12 items-start justify-center rounded-lg px-1 py-1.5 text-sm leading-relaxed sm:min-h-16 ${
                day === null
                  ? ""
                  : day === todayKey
                    ? "border border-[#10B981] bg-[var(--accent-soft)] font-bold"
                    : "bg-[var(--surface-muted)]"
              }`}
            >
              {day ?? ""}
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm leading-relaxed text-[var(--muted)]">
          {t("reservationsEmpty")} · {t("notConnectedNote")}
        </p>
      </section>
    </>
  );
}
