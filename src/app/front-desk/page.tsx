"use client";
import Link from "next/link";
import { useState } from "react";
import { Btn, Chip, Confirm, Empty, Field, Input, PageHead, Select, Sheet, useL } from "@/components/kit";
import { addDays, fmt, folioCalc, nights, roomAvailable, todayISO, uid, useStore, type Reservation, type Stay } from "@/lib/store";
export default function FrontDeskPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const today = todayISO();
  const [walk, setWalk] = useState<null | { guestId: string; newGuest: string; phone: string; roomId: string; checkOut: string; deposit: number; note: string }>(null);
  const [move, setMove] = useState<Stay | null>(null); const [moveRoom, setMoveRoom] = useState("");
  const [extend, setExtend] = useState<Stay | null>(null); const [extendDate, setExtendDate] = useState("");
  const [checkout, setCheckout] = useState<Stay | null>(null); const [err, setErr] = useState("");
  const gn = (id: string) => s.guests.find(g => g.id === id)?.name || "—";
  const rn = (id: string) => s.rooms.find(r => r.id === id)?.number || "—";
  const arrivals = s.reservations.filter(r => r.status === "confirmed" && r.checkIn === today);
  const departures = s.stays.filter(st => !st.checkedOutAt && st.checkOut === today);
  const inHouse = s.stays.filter(st => !st.checkedOutAt);
  const doCheckIn = (r: Reservation) => {
    const stay: Stay = { id: uid(), reservationId: r.id, roomId: r.roomId, guestId: r.guestId, checkIn: r.checkIn, checkOut: r.checkOut, rate: r.rate, discount: 0, checkedInAt: new Date().toISOString(), checkedOutAt: "", note: r.note };
    set(p => ({ ...p,
      stays: [...p.stays, stay],
      reservations: p.reservations.map(x => x.id === r.id ? { ...x, status: "checked_in" as const } : x),
      rooms: p.rooms.map(x => x.id === r.roomId ? { ...x, status: "occupied" as const } : x),
      payments: r.deposit > 0 ? [...p.payments, { id: uid(), stayId: stay.id, amount: r.deposit, method: "cash" as const, kind: "deposit" as const, at: new Date().toISOString(), note: "Deposit" }] : p.payments }));
    toast(L(`${gn(r.guestId)} Check-in ပြီးပြီ — အခန်း ${rn(r.roomId)}`, `Checked in ${gn(r.guestId)}`)); };
  const doWalkIn = () => { if (!walk) return;
    let guestId = walk.guestId; let add = null as null | { id: string; name: string; phone: string; idDoc: string; address: string; nationality: string; notes: string };
    if (walk.newGuest.trim()) { add = { id: uid(), name: walk.newGuest.trim(), phone: walk.phone, idDoc: "", address: "", nationality: "", notes: "" }; guestId = add.id; }
    if (!guestId) return setErr(L("Guest ရွေးပါ သို့မဟုတ် အမည်အသစ် ဖြည့်ပါ", "Pick a guest or type a new name"));
    if (!walk.roomId) return setErr(L("အခန်း ရွေးပါ", "Choose a room"));
    if (nights(today, walk.checkOut) < 1) return setErr(L("Check-out ရက် မှားနေပါတယ်", "Invalid check-out date"));
    if (!roomAvailable(s, walk.roomId, today, walk.checkOut)) return setErr(L("ဒီအခန်း ဒီရက်တွေမှာ မလွတ်ပါ", "Room not available for those dates"));
    const room = s.rooms.find(r => r.id === walk.roomId);
    const rate = s.roomTypes.find(t => t.id === room?.roomTypeId)?.price || 0;
    const stay: Stay = { id: uid(), reservationId: "", roomId: walk.roomId, guestId, checkIn: today, checkOut: walk.checkOut, rate, discount: 0, checkedInAt: new Date().toISOString(), checkedOutAt: "", note: walk.note };
    set(p => ({ ...p, guests: add ? [...p.guests, add] : p.guests, stays: [...p.stays, stay],
      rooms: p.rooms.map(x => x.id === walk.roomId ? { ...x, status: "occupied" as const } : x),
      payments: walk.deposit > 0 ? [...p.payments, { id: uid(), stayId: stay.id, amount: walk.deposit, method: "cash" as const, kind: "deposit" as const, at: new Date().toISOString(), note: "Deposit" }] : p.payments }));
    setWalk(null); toast(L(`Walk-in Check-in ပြီးပြီ — အခန်း ${rn(walk.roomId)}`, "Walk-in checked in")); };
  const doCheckout = (st: Stay) => {
    set(p => ({ ...p,
      stays: p.stays.map(x => x.id === st.id ? { ...x, checkedOutAt: new Date().toISOString() } : x),
      reservations: p.reservations.map(x => x.id === st.reservationId ? { ...x, status: "checked_out" as const } : x),
      rooms: p.rooms.map(x => x.id === st.roomId ? { ...x, status: "dirty" as const, hk: "dirty" as const } : x) }));
    toast(L(`${gn(st.guestId)} Check-out ပြီးပြီ — အခန်း သန့်ရှင်းရန်လို`, "Checked out — room needs cleaning")); };
  const section = (title: string, count: number, body: React.ReactNode) =>
    <section className="card rise p-4 sm:p-5"><h2 className="mb-3 font-semibold leading-[1.8]">{title} <span className="tnum text-[var(--accent)]">({count})</span></h2>{body}</section>;
  const stayRow = (st: Stay, actions: boolean) => { const c = folioCalc(s, st);
    return <div key={st.id} className="rounded-2xl bg-[var(--surface-muted)] p-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2 leading-[1.65]">
        <div><p className="font-semibold">{gn(st.guestId)}</p>
          <p className="text-sm text-[var(--muted)]">{L("အခန်း", "Room")} {rn(st.roomId)} · {st.checkIn} → {st.checkOut}</p></div>
        <Chip tone={c.balance > 0 ? "amber" : "green"}>{L("လက်ကျန်", "Balance")} {fmt(c.balance)} {s.settings.currency}</Chip>
      </div>
      {actions && <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Link href="/billing" className="pressable inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[var(--surface)] px-2 text-xs font-semibold">{L("ဘေလ်", "Folio")}</Link>
        <button type="button" onClick={() => { setErr(""); setMove(st); setMoveRoom(""); }} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--surface)] px-2 text-xs font-semibold">{L("အခန်းပြောင်း", "Move room")}</button>
        <button type="button" onClick={() => { setErr(""); setExtend(st); setExtendDate(addDays(st.checkOut, 1)); }} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--surface)] px-2 text-xs font-semibold">{L("ရက်တိုး", "Extend")}</button>
        <button type="button" onClick={() => setCheckout(st)} className="pressable min-h-11 flex-1 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-2 text-xs font-semibold text-white">Check-out</button>
      </div>}
    </div>; };
  return <div>
    <PageHead title="Front Desk" sub={L("ဒီနေ့ ဝင်မည့်သူ၊ ထွက်မည့်သူနှင့် တည်းခိုနေဆဲများ", "Today's arrivals, departures and in-house guests")}
      action={<Btn onClick={() => { setErr(""); setWalk({ guestId: "", newGuest: "", phone: "", roomId: "", checkOut: addDays(today, 1), deposit: 0, note: "" }); }}>+ Walk-in Check-in</Btn>} />
    <div className="grid gap-4 lg:grid-cols-3">
      {section(L("ဒီနေ့ ဝင်ရောက်မည့် Guest", "Arrivals today"), arrivals.length,
        arrivals.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("ဒီနေ့ ဝင်မယ့် Booking မရှိပါ", "No arrivals today")}</p>
        : <div className="space-y-2">{arrivals.map(r =>
          <div key={r.id} className="rounded-2xl bg-[var(--surface-muted)] p-3.5">
            <p className="font-semibold leading-[1.65]">{gn(r.guestId)}</p>
            <p className="text-sm leading-[1.7] text-[var(--muted)]">{L("အခန်း", "Room")} {rn(r.roomId)} · {r.checkIn} → {r.checkOut} · {r.guests} {L("ဦး", "guests")}</p>
            <Btn className="mt-2.5 w-full" onClick={() => doCheckIn(r)}>Check-in</Btn>
          </div>)}</div>)}
      {section(L("ဒီနေ့ ထွက်ခွာမည့် Guest", "Departures today"), departures.length,
        departures.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("ဒီနေ့ ထွက်မယ့်သူ မရှိပါ", "No departures today")}</p>
        : <div className="space-y-2">{departures.map(st => stayRow(st, true))}</div>)}
      {section(L("တည်းခိုနေဆဲ", "In-house"), inHouse.length,
        inHouse.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("တည်းခိုနေသူ မရှိသေးပါ", "No in-house guests")}</p>
        : <div className="space-y-2">{inHouse.map(st => stayRow(st, true))}</div>)}
    </div>
    {walk && <Sheet title="Walk-in Check-in" onClose={() => setWalk(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("Guest ရွေးရန်", "Guest")}><Select value={walk.guestId} onChange={v => setWalk({ ...walk, guestId: v })} options={s.guests.map(g => ({ value: g.id, label: g.name }))} placeholder={L("Guest မရှိသေး", "No guests yet")} /></Field>
        <Field label={L("သို့မဟုတ် Guest အသစ် အမည်", "Or new guest name")}><Input value={walk.newGuest} onChange={e => setWalk({ ...walk, newGuest: e.target.value })} /></Field>
        <Field label={L("ဖုန်း (Guest အသစ်အတွက်)", "Phone (new guest)")}><Input inputMode="tel" value={walk.phone} onChange={e => setWalk({ ...walk, phone: e.target.value })} /></Field>
        <Field label="Check-out"><Input type="date" value={walk.checkOut} onChange={e => setWalk({ ...walk, checkOut: e.target.value, roomId: "" })} /></Field>
        <Field label={L("လွတ်သော အခန်း *", "Available room *")} className="sm:col-span-2">
          <Select value={walk.roomId} onChange={v => setWalk({ ...walk, roomId: v })}
            options={s.rooms.filter(r => r.status === "vacant" && roomAvailable(s, r.id, today, walk.checkOut)).map(r => ({ value: r.id, label: `${L("အခန်း", "Room")} ${r.number} · ${s.roomTypes.find(t => t.id === r.roomTypeId)?.name || ""} — ${fmt(s.roomTypes.find(t => t.id === r.roomTypeId)?.price || 0)} ${s.settings.currency}` }))}
            placeholder={L("လွတ်တဲ့အခန်း ရွေးပါ", "Choose a vacant room")} /></Field>
        <Field label={`Deposit (${s.settings.currency})`}><Input type="number" inputMode="numeric" value={walk.deposit || ""} onChange={e => setWalk({ ...walk, deposit: Number(e.target.value) })} /></Field>
        <Field label={L("မှတ်ချက် (early/late စသည်)", "Note (early/late etc.)")}><Input value={walk.note} onChange={e => setWalk({ ...walk, note: e.target.value })} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium leading-[1.8] text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={doWalkIn}>Check-in</Btn></Sheet>}
    {move && <Sheet title={L("အခန်းပြောင်းရန်", "Move room")} onClose={() => setMove(null)}>
      <p className="mb-3 leading-[1.8] text-[var(--muted)]">{gn(move.guestId)} · {L("လက်ရှိအခန်း", "Current room")} {rn(move.roomId)}</p>
      <Field label={L("အခန်းအသစ် *", "New room *")}>
        <Select value={moveRoom} onChange={setMoveRoom}
          options={s.rooms.filter(r => r.id !== move.roomId && r.status === "vacant" && roomAvailable(s, r.id, today, move.checkOut)).map(r => ({ value: r.id, label: `${L("အခန်း", "Room")} ${r.number} · ${s.roomTypes.find(t => t.id === r.roomTypeId)?.name || ""}` }))}
          placeholder={L("လွတ်တဲ့အခန်း ရွေးပါ", "Choose a vacant room")} /></Field>
      {err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={() => { if (!moveRoom) return setErr(L("အခန်း ရွေးပါ", "Choose a room"));
        set(p => ({ ...p, stays: p.stays.map(x => x.id === move.id ? { ...x, roomId: moveRoom } : x),
          rooms: p.rooms.map(x => x.id === move.roomId ? { ...x, status: "dirty" as const, hk: "dirty" as const } : x.id === moveRoom ? { ...x, status: "occupied" as const } : x) }));
        setMove(null); toast(L(`အခန်း ${rn(moveRoom)} သို့ ပြောင်းပြီးပြီ`, "Room moved")); }}>{L("ပြောင်းရန်", "Move")}</Btn></Sheet>}
    {extend && <Sheet title={L("ရက်တိုးရန်", "Extend stay")} onClose={() => setExtend(null)}>
      <p className="mb-3 leading-[1.8] text-[var(--muted)]">{gn(extend.guestId)} · {L("အခန်း", "Room")} {rn(extend.roomId)} · {L("လက်ရှိ Check-out", "Current check-out")} {extend.checkOut}</p>
      <Field label={L("Check-out အသစ်", "New check-out")}><Input type="date" value={extendDate} onChange={e => setExtendDate(e.target.value)} /></Field>
      {err && <p className="mt-3 text-sm font-medium leading-[1.8] text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={() => {
        if (nights(extend.checkOut, extendDate) < 1) return setErr(L("ရက်အသစ်က လက်ရှိရက်ထက် နောက်ကျရပါမယ်", "New date must be later"));
        const clash = s.reservations.some(r => r.roomId === extend.roomId && r.id !== extend.reservationId && r.status === "confirmed" && r.checkIn < extendDate && extend.checkOut < r.checkOut);
        if (clash) return setErr(L("နောက်ထပ် Booking ရှိလို့ ဒီရက်ထိ တိုးလို့ မရပါ", "A later booking blocks this extension"));
        set(p => ({ ...p, stays: p.stays.map(x => x.id === extend.id ? { ...x, checkOut: extendDate } : x),
          reservations: p.reservations.map(x => x.id === extend.reservationId ? { ...x, checkOut: extendDate } : x) }));
        setExtend(null); toast(L("ရက်တိုးပြီးပြီ", "Stay extended")); }}>{L("ရက်တိုးရန်", "Extend")}</Btn></Sheet>}
    {checkout && (() => { const c = folioCalc(s, checkout); return <Confirm title="Check-out"
      body={c.balance > 0 ? L(`${gn(checkout.guestId)} — လက်ကျန် ${fmt(c.balance)} ${s.settings.currency} ကျန်နေပါတယ်။ ဘေလ်မှာ အရင် ရှင်းပြီးမှ Check-out လုပ်တာ ပိုကောင်းပါတယ်။ ဆက်လုပ်မလား?`, `Balance ${fmt(c.balance)} ${s.settings.currency} remains. Continue anyway?`)
        : L(`${gn(checkout.guestId)} — ဘေလ် ရှင်းပြီးသားပါ။ Check-out လုပ်မယ်။`, "Folio settled. Check out now.")}
      confirmLabel="Check-out" onClose={() => setCheckout(null)} onConfirm={() => doCheckout(checkout)} />; })()}
  </div>;
}
