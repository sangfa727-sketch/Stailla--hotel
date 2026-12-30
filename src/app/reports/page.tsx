"use client";
import { useMemo, useState } from "react";
import { Btn, Empty, Field, Input, Metric, PageHead, Sheet, useL } from "@/components/kit";
import { addDays, fmt, folioCalc, nights, todayISO, uid, useStore } from "@/lib/store";
export default function ReportsPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [from, setFrom] = useState(addDays(todayISO(), -6)); const [to, setTo] = useState(todayISO());
  const [auditOpen, setAuditOpen] = useState(false); const [auditNote, setAuditNote] = useState("");
  const [shiftForm, setShiftForm] = useState<null | { mode: "open" | "close"; cash: number; note: string }>(null);
  const cur = s.settings.currency;
  const stats = useMemo(() => {
    const dayCount = Math.max(1, nights(from, to) + 1);
    const roomNightsAvail = s.rooms.length * dayCount;
    let roomNightsSold = 0, roomRevenue = 0;
    for (const st of s.stays) {
      const a = st.checkIn > from ? st.checkIn : from;
      const b = st.checkOut < addDays(to, 1) ? st.checkOut : addDays(to, 1);
      const n = nights(a, b); if (n > 0) { roomNightsSold += n; roomRevenue += n * st.rate; }
    }
    const paymentsInPeriod = s.payments.filter(p => { const d = p.at.slice(0, 10); return d >= from && d <= to; });
    const revenue = paymentsInPeriod.reduce((a, p) => a + p.amount, 0);
    const cash = paymentsInPeriod.filter(p => p.method === "cash").reduce((a, p) => a + p.amount, 0);
    const arrivals = s.reservations.filter(r => r.checkIn >= from && r.checkIn <= to && r.status !== "cancelled").length;
    const departures = s.stays.filter(st => st.checkOut >= from && st.checkOut <= to).length;
    const occ = roomNightsAvail ? (roomNightsSold / roomNightsAvail) * 100 : 0;
    const adr = roomNightsSold ? roomRevenue / roomNightsSold : 0;
    const revpar = roomNightsAvail ? roomRevenue / roomNightsAvail : 0;
    // last 7 days revenue bars
    const bars = Array.from({ length: 7 }, (_, i) => { const d = addDays(to, i - 6);
      return { d, v: s.payments.filter(p => p.at.slice(0, 10) === d).reduce((a, p) => a + p.amount, 0) }; });
    return { dayCount, roomNightsSold, roomRevenue, revenue, cash, arrivals, departures, occ, adr, revpar, bars };
  }, [s, from, to]);
  const maxBar = Math.max(1, ...stats.bars.map(b => b.v));
  const openShift = s.shifts.find(sh => !sh.closedAt);
  const doAudit = () => {
    const today = todayISO();
    const rec = { id: uid(), date: today,
      arrivals: s.stays.filter(st => st.checkIn === today).length,
      departures: s.stays.filter(st => st.checkedOutAt.slice(0, 10) === today).length,
      inHouse: s.stays.filter(st => !st.checkedOutAt).length,
      revenue: s.payments.filter(p => p.at.slice(0, 10) === today).reduce((a, p) => a + p.amount, 0),
      cash: s.payments.filter(p => p.at.slice(0, 10) === today && p.method === "cash").reduce((a, p) => a + p.amount, 0),
      note: auditNote, at: new Date().toISOString() };
    set(p => ({ ...p, audits: [rec, ...p.audits] })); setAuditOpen(false); setAuditNote("");
    toast(L("နေ့ပိတ် (Night audit) ပြီးပြီ", "Night audit recorded")); };
  return <div>
    <PageHead title={L("အစီရင်ခံစာ", "Reports")} sub={L("ကိုယ်ထည့်ထားတဲ့ data ကနေပဲ တွက်ပါတယ်", "Computed only from your entered data")}
      action={<><Btn variant="ghost" onClick={() => setShiftForm(openShift ? { mode: "close", cash: 0, note: "" } : { mode: "open", cash: 0, note: "" })}>
          {openShift ? L("Shift ပိတ်ရန်", "Close shift") : L("Shift ဖွင့်ရန်", "Open shift")}</Btn>
        <Btn onClick={() => setAuditOpen(true)}>{L("နေ့ပိတ် Night Audit", "Night audit")}</Btn></>} />
    <div className="mb-5 grid gap-3 sm:grid-cols-2">
      <Field label={L("မှ", "From")}><Input type="date" value={from} onChange={e => setFrom(e.target.value)} /></Field>
      <Field label={L("ထိ", "To")}><Input type="date" value={to} onChange={e => setTo(e.target.value)} /></Field>
    </div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Metric label="Occupancy" value={s.rooms.length ? `${stats.occ.toFixed(1)}%` : "—"} icon="bed" index={0} />
      <Metric label={L("ရောင်းရအခန်းည", "Room nights sold")} value={String(stats.roomNightsSold)} icon="calendar" index={1} />
      <Metric label={`${L("ဝင်ငွေ (ငွေလက်ခံ)", "Revenue (collected)")} ${cur}`} value={fmt(stats.revenue)} icon="wallet" index={2} />
      <Metric label={`${L("ငွေသားဝင်ငွေ", "Cash collected")} ${cur}`} value={fmt(stats.cash)} icon="receipt" index={3} />
      <Metric label={`ADR ${cur}`} value={stats.roomNightsSold ? fmt(stats.adr) : "—"} icon="chart" index={4} />
      <Metric label={`RevPAR ${cur}`} value={s.rooms.length ? fmt(stats.revpar) : "—"} icon="chart" index={5} />
      <Metric label={L("ဝင်ရောက်မှု", "Arrivals")} value={String(stats.arrivals)} icon="bell" index={0} />
      <Metric label={L("ထွက်ခွာမှု", "Departures")} value={String(stats.departures)} icon="guests" index={1} />
    </div>
    <section className="card rise mt-4 p-4 sm:p-5">
      <h2 className="mb-4 font-semibold leading-[1.8]">{L("နောက်ဆုံး ၇ ရက် ဝင်ငွေ", "Last 7 days revenue")}</h2>
      {stats.bars.every(b => b.v === 0) ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("ဝင်ငွေ မရှိသေးပါ", "No revenue yet")}</p>
      : <div className="flex h-36 items-end gap-2">{stats.bars.map(b =>
        <div key={b.d} className="flex flex-1 flex-col items-center gap-1.5">
          <span className="tnum text-[10px] font-semibold text-[var(--muted)]">{b.v ? fmt(b.v) : ""}</span>
          <div className="w-full rounded-t-xl bg-gradient-to-t from-[var(--accent)] to-[var(--accent-2)] transition-all duration-500" style={{ height: `${Math.max(3, (b.v / maxBar) * 100)}%` }} />
          <span className="tnum text-[10px] text-[var(--faint)]">{b.d.slice(5)}</span>
        </div>)}</div>}
    </section>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <section className="card rise p-4 sm:p-5">
        <h2 className="mb-3 font-semibold leading-[1.8]">{L("နေ့ပိတ် မှတ်တမ်းများ", "Night audit records")}</h2>
        {s.audits.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("မှတ်တမ်း မရှိသေးပါ", "No records yet")}</p>
        : <div className="space-y-2">{s.audits.map(a =>
          <div key={a.id} className="rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.75]">
            <p className="font-semibold">{a.date}</p>
            <p className="tnum text-sm text-[var(--muted)]">{L("ဝင်", "Arr")} {a.arrivals} · {L("ထွက်", "Dep")} {a.departures} · {L("တည်းခိုနေ", "In-house")} {a.inHouse} · {L("ဝင်ငွေ", "Revenue")} {fmt(a.revenue)} {cur} · {L("ငွေသား", "Cash")} {fmt(a.cash)} {cur}</p>
            {a.note && <p className="text-sm">{a.note}</p>}</div>)}</div>}
      </section>
      <section className="card rise p-4 sm:p-5">
        <h2 className="mb-3 font-semibold leading-[1.8]">{L("Shift မှတ်တမ်းများ", "Shift records")}</h2>
        {s.shifts.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("မှတ်တမ်း မရှိသေးပါ", "No records yet")}</p>
        : <div className="space-y-2">{[...s.shifts].reverse().map(sh =>
          <div key={sh.id} className="rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.75]">
            <p className="font-semibold">{sh.staffName || L("ဝန်ထမ်း", "Staff")} · {sh.closedAt ? L("ပိတ်ပြီး", "Closed") : L("ဖွင့်ထား", "Open")}</p>
            <p className="tnum text-sm text-[var(--muted)]">{sh.openedAt.slice(0, 16).replace("T", " ")} → {sh.closedAt ? sh.closedAt.slice(0, 16).replace("T", " ") : "—"} · {L("အဖွင့်ငွေ", "Opening")} {fmt(sh.openingCash)}{sh.closingCash !== null ? ` · ${L("အပိတ်ငွေ", "Closing")} ${fmt(sh.closingCash)}` : ""} {cur}</p>
            {sh.handover && <p className="text-sm">{L("လွှဲပြောင်းမှတ်ချက်", "Handover")}: {sh.handover}</p>}</div>)}</div>}
      </section>
    </div>
    {auditOpen && <Sheet title={L("နေ့ပိတ် Night Audit", "Night audit")} onClose={() => setAuditOpen(false)}>
      <div className="space-y-1.5 leading-[1.85]">
        <p>{L("ရက်", "Date")}: {todayISO()}</p>
        <p className="tnum">{L("ဒီနေ့ဝင်", "Arrivals")}: {s.stays.filter(st => st.checkIn === todayISO()).length} · {L("ဒီနေ့ထွက်", "Departures")}: {s.stays.filter(st => st.checkedOutAt.slice(0, 10) === todayISO()).length} · {L("တည်းခိုနေ", "In-house")}: {s.stays.filter(st => !st.checkedOutAt).length}</p>
        <p className="tnum">{L("ဒီနေ့ဝင်ငွေ", "Revenue today")}: {fmt(s.payments.filter(p => p.at.slice(0, 10) === todayISO()).reduce((a, p) => a + p.amount, 0))} {cur}</p>
        <p className="tnum">{L("လက်ကျန် မရှင်းရသေးသော Folio", "Folios with balance")}: {s.stays.filter(st => !st.checkedOutAt && folioCalc(s, st).balance > 0).length}</p>
      </div>
      <div className="mt-3"><Field label={L("မှတ်ချက်", "Note")}><Input value={auditNote} onChange={e => setAuditNote(e.target.value)} /></Field></div>
      <Btn className="mt-4 w-full" onClick={doAudit}>{L("နေ့ပိတ် အတည်ပြုရန်", "Confirm day close")}</Btn></Sheet>}
    {shiftForm && <Sheet title={shiftForm.mode === "open" ? L("Shift ဖွင့်ရန်", "Open shift") : L("Shift ပိတ်ရန်", "Close shift")} onClose={() => setShiftForm(null)}>
      <div className="grid gap-3">
        <Field label={`${shiftForm.mode === "open" ? L("အဖွင့် ငွေသားလက်ကျန်", "Opening cash") : L("အပိတ် ငွေသားလက်ကျန်", "Closing cash count")} (${cur})`}>
          <Input type="number" inputMode="numeric" value={shiftForm.cash || ""} onChange={e => setShiftForm({ ...shiftForm, cash: Number(e.target.value) })} /></Field>
        {shiftForm.mode === "close" && <Field label={L("လွှဲပြောင်းမှတ်ချက်", "Handover note")}>
          <Input value={shiftForm.note} onChange={e => setShiftForm({ ...shiftForm, note: e.target.value })} /></Field>}
      </div>
      <Btn className="mt-4 w-full" onClick={() => {
        if (shiftForm.mode === "open") {
          const staffName = s.staff.find(x => x.id === s.currentStaffId)?.name || "";
          set(p => ({ ...p, shifts: [...p.shifts, { id: uid(), staffName, openedAt: new Date().toISOString(), closedAt: "", openingCash: shiftForm.cash, closingCash: null, handover: "" }] }));
          toast(L("Shift ဖွင့်ပြီးပြီ", "Shift opened"));
        } else if (openShift) {
          set(p => ({ ...p, shifts: p.shifts.map(x => x.id === openShift.id ? { ...x, closedAt: new Date().toISOString(), closingCash: shiftForm.cash, handover: shiftForm.note } : x) }));
          toast(L("Shift ပိတ်ပြီးပြီ", "Shift closed"));
        }
        setShiftForm(null); }}>{shiftForm.mode === "open" ? L("ဖွင့်ရန်", "Open") : L("ပိတ်ရန်", "Close")}</Btn></Sheet>}
  </div>;
}
