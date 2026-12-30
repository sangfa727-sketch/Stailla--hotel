"use client";
import { useMemo, useState } from "react";
import { Btn, Chip, Confirm, Empty, Field, Input, PageHead, SearchBox, Select, Sheet, useL } from "@/components/kit";
import { addDays, fmt, nights, roomAvailable, todayISO, uid, useStore, type Reservation, type ResStatus } from "@/lib/store";
const MY_MONTHS = ["ဇန်နဝါရီ", "ဖေဖော်ဝါရီ", "မတ်", "ဧပြီ", "မေ", "ဇွန်", "ဇူလိုင်", "ဩဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ"];
export default function ReservationsPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [tab, setTab] = useState<"list" | "calendar" | "avail">("list");
  const [q, setQ] = useState(""); const [fS, setFS] = useState("all");
  const [form, setForm] = useState<Reservation | null>(null); const [newGuest, setNewGuest] = useState("");
  const [err, setErr] = useState(""); const [cancelRes, setCancelRes] = useState<Reservation | null>(null);
  const now = new Date(); const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [avIn, setAvIn] = useState(todayISO()); const [avOut, setAvOut] = useState(addDays(todayISO(), 1));
  const gn = (id: string) => s.guests.find(g => g.id === id)?.name || "—";
  const rn = (id: string) => s.rooms.find(r => r.id === id)?.number || "—";
  const stLabel = (st: ResStatus) => ({ confirmed: L("အတည်ပြုပြီး", "Confirmed"), checked_in: L("Check-in ပြီး", "Checked in"), checked_out: L("Check-out ပြီး", "Checked out"), cancelled: L("ဖျက်ပြီး", "Cancelled"), no_show: "No-show" })[st];
  const stTone = { confirmed: "blue", checked_in: "green", checked_out: "muted", cancelled: "rose", no_show: "amber" } as const;
  const list = useMemo(() => s.reservations.filter(r => (fS === "all" || r.status === fS) && (gn(r.guestId) + rn(r.roomId)).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.checkIn.localeCompare(b.checkIn)), [s.reservations, s.guests, s.rooms, q, fS]);
  const openNew = () => { setErr(""); setNewGuest("");
    setForm({ id: uid(), guestId: s.guests[0]?.id || "", roomId: "", checkIn: todayISO(), checkOut: addDays(todayISO(), 1), guests: 1, rate: 0, deposit: 0, status: "confirmed", note: "", createdAt: new Date().toISOString() }); };
  const availRooms = form ? s.rooms.filter(r => r.status !== "maintenance" && roomAvailable(s, r.id, form.checkIn, form.checkOut, form.id)) : [];
  const save = () => { if (!form) return;
    let guestId = form.guestId; let guestToAdd = null as null | { id: string; name: string; phone: string; idDoc: string; address: string; nationality: string; notes: string };
    if (newGuest.trim()) { guestToAdd = { id: uid(), name: newGuest.trim(), phone: "", idDoc: "", address: "", nationality: "", notes: "" }; guestId = guestToAdd.id; }
    if (!guestId) return setErr(L("Guest ရွေးပါ သို့မဟုတ် အမည်အသစ် ဖြည့်ပါ", "Pick a guest or type a new name"));
    if (!form.roomId) return setErr(L("အခန်း ရွေးပါ", "Choose a room"));
    if (nights(form.checkIn, form.checkOut) < 1) return setErr(L("Check-out ရက်က Check-in ထက် နောက်ကျရပါမယ်", "Check-out must be after check-in"));
    if (!roomAvailable(s, form.roomId, form.checkIn, form.checkOut, form.id))
      return setErr(L(`အခန်း ${rn(form.roomId)} က ဒီရက်တွေမှာ ဘိုကင်ရှိပြီးသားပါ — Double-booking မရပါ။ တခြားအခန်း/ရက် ရွေးပါ။`, `Room ${rn(form.roomId)} is already booked for those dates — double-booking blocked.`));
    const room = s.rooms.find(r => r.id === form.roomId);
    const rate = form.rate > 0 ? form.rate : (s.roomTypes.find(t => t.id === room?.roomTypeId)?.price || 0);
    const rec = { ...form, guestId, rate };
    set(p => ({ ...p, guests: guestToAdd ? [...p.guests, guestToAdd] : p.guests,
      reservations: p.reservations.some(r => r.id === rec.id) ? p.reservations.map(r => r.id === rec.id ? rec : r) : [...p.reservations, rec] }));
    setForm(null); toast(L("Booking သိမ်းပြီးပြီ", "Reservation saved")); };
  const setResStatus = (r: Reservation, status: ResStatus) => {
    set(p => ({ ...p, reservations: p.reservations.map(x => x.id === r.id ? { ...x, status } : x) }));
    toast(`${gn(r.guestId)} — ${stLabel(status)}`); };
  const daysInMonth = new Date(ym.y, ym.m + 1, 0).getDate();
  const firstDow = new Date(ym.y, ym.m, 1).getDay();
  const cells: (string | null)[] = [...Array(firstDow).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => `${ym.y}-${String(ym.m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`)];
  const moveMonth = (d: number) => setYm(p => { const m = p.m + d; return { y: p.y + Math.floor(m / 12), m: ((m % 12) + 12) % 12 }; });
  return <div>
    <PageHead title={L("Booking Calendar", "Reservations")} sub={L("ကြိုတင်ဘိုကင် စီမံရန် — Double-booking အလိုအလျောက် တားပါတယ်", "Manage bookings — double-booking is blocked automatically")}
      action={<Btn onClick={openNew}>+ {L("Booking အသစ်", "New booking")}</Btn>} />
    <div className="mb-4 flex gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 backdrop-blur">
      {([["list", L("စာရင်း", "List")], ["calendar", L("Calendar", "Calendar")], ["avail", L("အခန်းလွတ် စစ်", "Availability")]] as const).map(([k, label]) =>
        <button key={k} type="button" onClick={() => setTab(k)} className={`pressable min-h-11 flex-1 rounded-xl px-2 text-sm font-semibold leading-[1.7] ${tab === k ? "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white" : "text-[var(--muted)]"}`}>{label}</button>)}
    </div>
    {tab === "list" && <>
      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <SearchBox value={q} onChange={setQ} placeholder={L("Guest / အခန်းနံပါတ် ရှာရန်", "Search guest / room")} />
        <div className="sm:w-48"><Select value={fS} onChange={setFS} options={[{ value: "all", label: L("အခြေအနေ အားလုံး", "All statuses") }, ...(["confirmed", "checked_in", "checked_out", "cancelled", "no_show"] as ResStatus[]).map(st => ({ value: st, label: stLabel(st) }))]} /></div>
      </div>
      {s.reservations.length === 0 ? <Empty title={L("Booking မရှိသေးပါ", "No bookings yet")} hint={s.rooms.length === 0 ? L("အရင် အခန်းများ ထည့်ပါ။", "Add rooms first.") : undefined}
          action={<Btn onClick={openNew}>+ {L("Booking အသစ်", "New booking")}</Btn>} />
      : list.length === 0 ? <Empty title={L("ရှာတွေ့မှု မရှိပါ", "No matching bookings")} />
      : <div className="grid gap-3 lg:grid-cols-2">{list.map((r, i) =>
        <div key={r.id} className="card rise p-4" style={{ "--i": i % 8 } as React.CSSProperties}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="leading-[1.65]"><p className="font-semibold">{gn(r.guestId)}</p>
              <p className="text-sm text-[var(--muted)]">{L("အခန်း", "Room")} {rn(r.roomId)} · {r.checkIn} → {r.checkOut} · {nights(r.checkIn, r.checkOut)} {L("ည", "nights")} · {r.guests} {L("ဦး", "guests")}</p>
              <p className="tnum text-sm font-semibold">{fmt(r.rate * nights(r.checkIn, r.checkOut))} {s.settings.currency}{r.deposit ? ` · Deposit ${fmt(r.deposit)}` : ""}</p></div>
            <Chip tone={stTone[r.status]}>{stLabel(r.status)}</Chip>
          </div>
          {r.status === "confirmed" && <div className="mt-3 flex flex-wrap gap-1.5">
            <button type="button" onClick={() => { setErr(""); setNewGuest(""); setForm({ ...r }); }} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--surface-muted)] px-2 text-xs font-semibold">{L("ပြင်", "Edit")}</button>
            <button type="button" onClick={() => setResStatus(r, "no_show")} className="pressable min-h-11 flex-1 rounded-xl bg-amber-500/10 px-2 text-xs font-semibold text-amber-500">No-show</button>
            <button type="button" onClick={() => setCancelRes(r)} className="pressable min-h-11 flex-1 rounded-xl bg-rose-500/10 px-2 text-xs font-semibold text-rose-500">{L("ဖျက်", "Cancel")}</button>
          </div>}
        </div>)}</div>}
    </>}
    {tab === "calendar" && <div className="card p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => moveMonth(-1)} className="pressable flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-muted)]" aria-label={L("အရင်လ", "Previous month")}>‹</button>
        <p className="font-bold leading-[1.7]">{L(MY_MONTHS[ym.m], new Date(ym.y, ym.m).toLocaleString("en", { month: "long" }))} {ym.y}</p>
        <button type="button" onClick={() => moveMonth(1)} className="pressable flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-muted)]" aria-label={L("နောက်လ", "Next month")}>›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[var(--muted)]">
        {[L("နွေ", "Su"), L("လာ", "Mo"), L("ဂါ", "Tu"), L("ဟူး", "We"), L("တေး", "Th"), L("သော", "Fr"), L("နေ", "Sa")].map((d, i) => <div key={i} className="py-1.5">{d}</div>)}
        {cells.map((iso, i) => { if (!iso) return <div key={i} />;
          const dayRes = s.reservations.filter(r => (r.status === "confirmed" || r.status === "checked_in") && r.checkIn <= iso && iso < r.checkOut);
          return <div key={i} className={`min-h-16 rounded-xl border p-1 text-left ${iso === todayISO() ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--surface-muted)]"}`}>
            <p className="tnum text-xs font-bold">{Number(iso.slice(8))}</p>
            {dayRes.slice(0, 2).map(r => <p key={r.id} className="mt-0.5 truncate rounded bg-[var(--accent-2)]/25 px-1 text-[10px] font-semibold leading-[1.6]">{rn(r.roomId)} {gn(r.guestId)}</p>)}
            {dayRes.length > 2 && <p className="text-[10px] text-[var(--muted)]">+{dayRes.length - 2}</p>}
          </div>; })}
      </div></div>}
    {tab === "avail" && <div className="card p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Check-in"><Input type="date" value={avIn} onChange={e => setAvIn(e.target.value)} /></Field>
        <Field label="Check-out"><Input type="date" value={avOut} onChange={e => setAvOut(e.target.value)} /></Field>
      </div>
      <div className="mt-4 space-y-2">
        {s.rooms.length === 0 ? <p className="leading-[1.8] text-[var(--muted)]">{L("အခန်း မထည့်ရသေးပါ", "No rooms yet")}</p>
        : s.rooms.map(r => { const free = nights(avIn, avOut) >= 1 && roomAvailable(s, r.id, avIn, avOut);
          return <div key={r.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.7]">
            <span>{L("အခန်း", "Room")} {r.number} · {s.roomTypes.find(t => t.id === r.roomTypeId)?.name || "—"}</span>
            <Chip tone={free ? "green" : "rose"}>{free ? L("လွတ်သည်", "Available") : L("မလွတ်ပါ", "Booked")}</Chip></div>; })}
      </div></div>}
    {form && <Sheet title={s.reservations.some(r => r.id === form.id) ? L("Booking ပြင်ရန်", "Edit booking") : L("Booking အသစ်", "New booking")} onClose={() => setForm(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("Guest ရွေးရန်", "Guest")}><Select value={form.guestId} onChange={v => setForm({ ...form, guestId: v })} options={s.guests.map(g => ({ value: g.id, label: `${g.name}${g.phone ? " · " + g.phone : ""}` }))} placeholder={L("Guest မရှိသေး", "No guests yet")} /></Field>
        <Field label={L("သို့မဟုတ် Guest အသစ် အမည်", "Or new guest name")}><Input value={newGuest} onChange={e => setNewGuest(e.target.value)} /></Field>
        <Field label="Check-in"><Input type="date" value={form.checkIn} onChange={e => setForm({ ...form, checkIn: e.target.value, roomId: "" })} /></Field>
        <Field label="Check-out"><Input type="date" value={form.checkOut} onChange={e => setForm({ ...form, checkOut: e.target.value, roomId: "" })} /></Field>
        <Field label={L("လွတ်သော အခန်း ရွေးရန် *", "Available room *")} className="sm:col-span-2">
          <Select value={form.roomId} onChange={v => { const room = s.rooms.find(r => r.id === v); setForm({ ...form, roomId: v, rate: s.roomTypes.find(t => t.id === room?.roomTypeId)?.price || form.rate }); }}
            options={availRooms.map(r => ({ value: r.id, label: `${L("အခန်း", "Room")} ${r.number} · ${s.roomTypes.find(t => t.id === r.roomTypeId)?.name || ""} — ${fmt(s.roomTypes.find(t => t.id === r.roomTypeId)?.price || 0)} ${s.settings.currency}` }))}
            placeholder={availRooms.length ? L("အခန်း ရွေးပါ", "Choose a room") : L("ဒီရက်တွေမှာ လွတ်တဲ့အခန်း မရှိပါ", "No rooms free for these dates")} /></Field>
        <Field label={L("ဧည့်သည် အရေအတွက်", "Guests")}><Input type="number" inputMode="numeric" value={form.guests} onChange={e => setForm({ ...form, guests: Number(e.target.value) })} /></Field>
        <Field label={`${L("တစ်ညဈေး", "Rate / night")} (${s.settings.currency})`}><Input type="number" inputMode="numeric" value={form.rate || ""} onChange={e => setForm({ ...form, rate: Number(e.target.value) })} /></Field>
        <Field label={`Deposit (${s.settings.currency})`}><Input type="number" inputMode="numeric" value={form.deposit || ""} onChange={e => setForm({ ...form, deposit: Number(e.target.value) })} /></Field>
        <Field label={L("မှတ်ချက်", "Note")}><Input value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} /></Field>
      </div>
      {nights(form.checkIn, form.checkOut) >= 1 && form.rate > 0 && <p className="tnum mt-3 rounded-xl bg-[var(--accent-soft)] px-3.5 py-2.5 font-semibold leading-[1.8]">
        {nights(form.checkIn, form.checkOut)} {L("ည", "nights")} × {fmt(form.rate)} = {fmt(nights(form.checkIn, form.checkOut) * form.rate)} {s.settings.currency}</p>}
      {err && <p className="mt-3 text-sm font-medium leading-[1.8] text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={save}>{L("Booking သိမ်းရန်", "Save booking")}</Btn></Sheet>}
    {cancelRes && <Confirm title={L("Booking ဖျက်မှာ သေချာလား", "Cancel booking?")}
      body={L(`${gn(cancelRes.guestId)} · အခန်း ${rn(cancelRes.roomId)} · ${cancelRes.checkIn} → ${cancelRes.checkOut}`, `${gn(cancelRes.guestId)} · Room ${rn(cancelRes.roomId)}`)}
      confirmLabel={L("ဖျက်ရန်", "Cancel booking")} onClose={() => setCancelRes(null)}
      onConfirm={() => setResStatus(cancelRes, "cancelled")} />}
  </div>;
}
