"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useShell } from "./Providers";
import { Icon, type IconName } from "./icons";
import { useStore } from "@/lib/store";

/** Bilingual inline label: L("မြန်မာ","English") */
export function useL() { const { lang } = useShell(); return (my: string, en: string) => (lang === "my" ? my : en); }

export function Btn({ children, onClick, variant = "primary", className = "", type = "button", disabled }: {
  children: ReactNode; onClick?: () => void; variant?: "primary" | "ghost" | "danger" | "soft";
  className?: string; type?: "button" | "submit"; disabled?: boolean;
}) {
  const styles = {
    primary: "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white shadow-[0_8px_22px_var(--accent-glow)]",
    ghost: "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]",
    soft: "bg-[var(--accent-soft)] text-[var(--accent)]",
    danger: "bg-rose-500/15 text-rose-500",
  }[variant];
  return <button type={type} disabled={disabled} onClick={onClick}
    className={`pressable inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold leading-[1.7] disabled:opacity-40 ${styles} ${className}`}>{children}</button>;
}

export function Field({ label, error, children, className = "" }: { label: string; error?: string; children: ReactNode; className?: string }) {
  return <label className={`block ${className}`}>
    <span className="mb-1.5 block text-sm font-medium leading-[1.8] text-[var(--muted)]">{label}</span>
    {children}
    {error ? <span className="mt-1 block text-xs font-medium leading-[1.7] text-rose-500">{error}</span> : null}
  </label>;
}
const inputCls = "min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.8] outline-none transition-colors focus:border-[var(--accent)] placeholder:text-[var(--faint)]";
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) { return <input {...props} className={`${inputCls} ${props.className || ""}`} />; }
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea {...props} className={`${inputCls} min-h-20 ${props.className || ""}`} />; }

export interface Opt { value: string; label: string; }
/** Premium custom select — no native select styling. */
export function Select({ value, onChange, options, placeholder }: { value: string; onChange: (v: string) => void; options: Opt[]; placeholder?: string }) {
  const [open, setOpen] = useState(false); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, []);
  const cur = options.find(o => o.value === value);
  return <div ref={ref} className="relative">
    <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}
      className="pressable flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-left leading-[1.8] outline-none focus:border-[var(--accent)]">
      <span className={`min-w-0 truncate ${cur ? "" : "text-[var(--faint)]"}`}>{cur ? cur.label : placeholder || "—"}</span>
      <span className={`shrink-0 text-[var(--muted)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}>▾</span>
    </button>
    {open ? <div className="sheet-in absolute inset-x-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] p-1.5 shadow-[var(--shadow)]">
      {options.length === 0 ? <p className="px-3 py-2.5 text-sm text-[var(--muted)]">—</p> : options.map(o => (
        <button key={o.value} type="button" onClick={() => { onChange(o.value); setOpen(false); }}
          className={`pressable flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left leading-[1.8] ${o.value === value ? "bg-[var(--accent-soft)] font-semibold" : "hover:bg-[var(--surface-muted)]"}`}>
          <span className="min-w-0 truncate">{o.label}</span>{o.value === value ? <span className="text-[var(--accent)]">✓</span> : null}
        </button>))}
    </div> : null}
  </div>;
}

export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" onClick={() => onChange(!value)} aria-pressed={value}
    className="pressable flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.8]">
    <span>{label}</span>
    <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${value ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${value ? "left-[1.375rem]" : "left-0.5"}`} />
    </span>
  </button>;
}

/** Bottom sheet on phone (above bottom nav), centered dialog on desktop. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const L = useL();
  useEffect(() => { const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); }; document.addEventListener("keydown", h); return () => document.removeEventListener("keydown", h); }, [onClose]);
  return <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={title}>
    <button type="button" aria-label={L("ပိတ်ရန်", "Close")} onClick={onClose} className="fade-in absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
    <div className="sheet-in absolute inset-x-3 bottom-[calc(5.9rem+env(safe-area-inset-bottom))] max-h-[calc(100dvh-8.5rem)] overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface-solid)] p-5 shadow-[var(--shadow)] sm:inset-x-auto sm:left-1/2 sm:top-1/2 sm:bottom-auto sm:max-h-[88dvh] sm:w-[min(34rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h2 className="text-lg font-bold leading-[1.6]">{title}</h2>
        <button type="button" onClick={onClose} aria-label={L("ပိတ်ရန်", "Close")}
          className="pressable flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-lg">✕</button>
      </div>
      {children}
    </div>
  </div>;
}

export function Confirm({ title, body, confirmLabel, onConfirm, onClose }: { title: string; body: string; confirmLabel: string; onConfirm: () => void; onClose: () => void }) {
  const L = useL();
  return <Sheet title={title} onClose={onClose}>
    <p className="mb-5 leading-[1.85] text-[var(--muted)]">{body}</p>
    <div className="flex gap-2">
      <Btn variant="ghost" className="flex-1" onClick={onClose}>{L("မလုပ်တော့ပါ", "Cancel")}</Btn>
      <Btn variant="danger" className="flex-1" onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Btn>
    </div>
  </Sheet>;
}

export function Chip({ children, tone = "muted" }: { children: ReactNode; tone?: "green" | "amber" | "rose" | "blue" | "muted" | "violet" }) {
  const tones = { green: "bg-emerald-500/15 text-emerald-500", amber: "bg-amber-500/15 text-amber-500", rose: "bg-rose-500/15 text-rose-500", blue: "bg-sky-500/15 text-sky-500", violet: "bg-violet-500/15 text-violet-500", muted: "bg-[var(--surface-muted)] text-[var(--muted)]" }[tone];
  const dot = { green: "bg-emerald-400", amber: "bg-amber-400", rose: "bg-rose-400", blue: "bg-sky-400", violet: "bg-violet-400", muted: "bg-[var(--faint)]" }[tone];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-[1.6] ${tones}`}>
    <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dot} shadow-[0_0_6px_currentColor]`} />{children}</span>;
}

export function Empty({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return <div className="card rise relative flex flex-col items-center gap-2 overflow-hidden px-6 py-10 text-center">
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(420px_110px_at_50%_0%,var(--accent-soft),transparent_70%)]" />
    <p className="relative font-semibold leading-[1.8]">{title}</p>
    {hint ? <p className="relative max-w-md text-sm leading-[1.85] text-[var(--muted)]">{hint}</p> : null}
    {action ? <div className="relative mt-2">{action}</div> : null}
  </div>;
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return <div className="relative">
    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--faint)]"><Icon name="search" size={17} /></span>
    <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 leading-[1.8] outline-none backdrop-blur transition-colors focus:border-[var(--accent)] placeholder:text-[var(--faint)]" />
  </div>;
}

export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
    <div className="min-w-0">
      <p className="eyebrow">Stailla Hotel</p>
      <h1 className="mt-1 text-[1.65rem] font-bold leading-[1.45] tracking-tight sm:text-3xl">{title}</h1>
      {sub ? <p className="mt-1 max-w-xl text-sm leading-[1.8] text-[var(--muted)]">{sub}</p> : null}
    </div>
    {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
  </header>;
}

export function Metric({ label, value, icon, index = 0 }: { label: string; value: string; icon: IconName; index?: number }) {
  const tints = ["from-emerald-400/25 to-emerald-400/5 text-emerald-500", "from-sky-400/25 to-sky-400/5 text-sky-500", "from-violet-400/25 to-violet-400/5 text-violet-500", "from-amber-400/25 to-amber-400/5 text-amber-500", "from-teal-400/25 to-teal-400/5 text-teal-500", "from-rose-400/25 to-rose-400/5 text-rose-500"];
  return <div className="card rise relative overflow-hidden px-4 py-4 sm:px-5" style={{ "--i": index } as React.CSSProperties}>
    <div className="relative flex items-start justify-between gap-3">
      <p className="min-w-0 text-sm font-medium leading-[1.8] text-[var(--muted)]">{label}</p>
      <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tints[index % 6]}`}><Icon name={icon} size={18} /></span>
    </div>
    <p className="tnum relative mt-1 truncate text-[1.55rem] font-bold leading-[1.4] tracking-tight">{value}</p>
  </div>;
}

export function Toasts() {
  const { toasts } = useStore();
  return <div className="pointer-events-none fixed inset-x-0 bottom-[calc(6.2rem+env(safe-area-inset-bottom))] z-[80] flex flex-col items-center gap-2 px-4 md:bottom-8">
    {toasts.map(t => <div key={t.id} className="sheet-in rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-4 py-2.5 text-sm font-semibold leading-[1.7] shadow-[var(--shadow)]">
      <span className="mr-2 text-[var(--accent)]">✓</span>{t.msg}</div>)}
  </div>;
}

export function SessionBanner() {
  const L = useL();
  return <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-[1.8]">
    <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
    <p>{L("Database မချိတ်ရသေးပါ — ဒီ session အတွင်းပဲ အလုပ်လုပ်ပါတယ်။ Page reload လုပ်ရင် ထည့်ထားတာ ပျောက်ပါမယ်။ Settings မှာ Backup (JSON) ထုတ်သိမ်းနိုင်ပါတယ်။",
      "No database connected yet — works within this session only. Reloading the page loses entered data. Export a JSON backup in Settings.")}</p>
  </div>;
}
