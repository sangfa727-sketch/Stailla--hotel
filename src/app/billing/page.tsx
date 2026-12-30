"use client";
import { useState } from "react";
import { Btn, Chip, Empty, Field, Input, PageHead, Select, Sheet, useL } from "@/components/kit";
import { fmt, folioCalc, uid, useStore, type PayMethod, type Stay } from "@/lib/store";
export default function BillingPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [selId, setSelId] = useState(""); const [showSettled, setShowSettled] = useState(false);
  const [item, setItem] = useState<null | { label: string; qty: number; amount: number }>(null);
  const [pay, setPay] = useState<null | { amount: number; method: PayMethod; kind: "payment" | "refund" | "deposit" }>(null);
  const [disc, setDisc] = useState<number | null>(null); const [err, setErr] = useState("");
  const gn = (id: string) => s.guests.find(g => g.id === id)?.name || "—";
  const rn = (id: string) => s.rooms.find(r => r.id === id)?.number || "—";
  const stays = s.stays.filter(st => showSettled ? true : !st.checkedOutAt);
  const stay: Stay | undefined = s.stays.find(st => st.id === selId) || stays[0];
  const methodLabel = (m: PayMethod) => ({ cash: L("ငွေသား", "Cash"), mobile: "Mobile Money", card: L("ကတ်", "Card"), bank: L("ဘဏ်", "Bank") })[m];
  const quickItems = [L("အစားအသောက်", "Food"), L("အဝတ်လျှော်", "Laundry"), "Extra bed", L("အပိုဝန်ဆောင်မှု", "Extra service")];
  return <div>
    <PageHead title={L("ဘေလ် (Folio)", "Billing (Folio)")} sub={L("အခန်းခ၊ အပိုဝန်ဆောင်မှု၊ အခွန်နှင့် ငွေချေမှု စီမံရန်", "Room charges, extras, tax and payments")}
      action={<Btn variant="ghost" onClick={() => setShowSettled(v => !v)}>{showSettled ? L("ဖွင့်ထားတာပဲ ပြရန်", "Open only") : L("Check-out ပြီး အပါအဝင်", "Include checked-out")}</Btn>} />
    {s.stays.length === 0 ? <Empty title={L("Folio မရှိသေးပါ", "No folios yet")} hint={L("Guest Check-in လုပ်ရင် Folio အလိုအလျောက် ဖွင့်ပါမယ်။", "A folio opens automatically at check-in.")} />
    : stays.length === 0 ? <Empty title={L("ဖွင့်ထားတဲ့ Folio မရှိပါ", "No open folios")} />
    : <div className="grid gap-4 lg:grid-cols-[20rem_1fr]">
      <div className="space-y-2">{stays.map(st => { const c = folioCalc(s, st);
        return <button key={st.id} type="button" onClick={() => setSelId(st.id)}
          className={`pressable w-full rounded-2xl border p-3.5 text-left leading-[1.65] ${stay?.id === st.id ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--surface)]"}`}>
          <span className="flex items-center justify-between gap-2"><span className="font-semibold">{gn(st.guestId)}</span>
            <Chip tone={st.checkedOutAt ? "muted" : c.balance > 0 ? "amber" : "green"}>{st.checkedOutAt ? L("ထွက်ပြီး", "Out") : c.balance > 0 ? L("လက်ကျန်ရှိ", "Balance due") : L("ရှင်းပြီး", "Settled")}</Chip></span>
          <span className="block text-sm text-[var(--muted)]">{L("အခန်း", "Room")} {rn(st.roomId)} · {st.checkIn} → {st.checkOut}</span>
          <span className="tnum block text-sm font-semibold">{L("လက်ကျန်", "Balance")} {fmt(c.balance)} {s.settings.currency}</span>
        </button>; })}</div>
      {stay && (() => { const c = folioCalc(s, stay);
        const items = s.folioItems.filter(i => i.stayId === stay.id);
        const pays = s.payments.filter(p => p.stayId === stay.id);
        const row = (label: string, val: number, bold = false) =>
          <div className={`flex justify-between gap-3 py-1.5 leading-[1.8] ${bold ? "border-t border-[var(--border)] text-base font-bold" : ""}`}>
            <span className={bold ? "" : "text-[var(--muted)]"}>{label}</span><span className="tnum">{fmt(val)} {s.settings.currency}</span></div>;
        return <div className="card rise p-5" id="folio-print">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div className="leading-[1.65]"><p className="text-lg font-bold">{s.settings.name || "Stailla Hotel"}</p>
              <p className="text-sm text-[var(--muted)]">{gn(stay.guestId)} · {L("အခန်း", "Room")} {rn(stay.roomId)} · {stay.checkIn} → {stay.checkOut}</p></div>
            <Chip tone={stay.checkedOutAt ? "muted" : "green"}>{stay.checkedOutAt ? L("Check-out ပြီး", "Checked out") : L("တည်းခိုနေ", "In-house")}</Chip>
          </div>
          {row(`${L("အခန်းခ", "Room charge")} (${c.nightCount} ${L("ည", "nights")} × ${fmt(stay.rate)})`, c.roomTotal)}
          {items.map(i => <div key={i.id} className="flex items-center justify-between gap-3 py-1.5 leading-[1.8]">
            <span className="text-[var(--muted)]">{i.label} × {i.qty}</span>
            <span className="flex items-center gap-2"><span className="tnum">{fmt(i.qty * i.amount)} {s.settings.currency}</span>
              {!stay.checkedOutAt && <button type="button" aria-label={L("ဖျက်", "Delete")} onClick={() => { set(p => ({ ...p, folioItems: p.folioItems.filter(x => x.id !== i.id) })); toast(L("ဖျက်ပြီးပြီ", "Removed")); }}
                className="pressable flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">✕</button>}</span></div>)}
          {row(L("စုစုပေါင်း (အခွန်မပါ)", "Subtotal"), c.subtotal)}
          {c.discount > 0 && row(L("လျှော့ဈေး", "Discount"), -c.discount)}
          {s.settings.servicePct > 0 && row(`Service charge ${s.settings.servicePct}%`, c.service)}
          {s.settings.taxPct > 0 && row(`${L("အခွန်", "Tax")} ${s.settings.taxPct}%`, c.tax)}
          {row(L("စုစုပေါင်း ကျသင့်ငွေ", "Total"), c.total, true)}
          {pays.map(p => <div key={p.id} className="flex justify-between gap-3 py-1 leading-[1.8]">
            <span className="text-[var(--muted)]">{p.kind === "deposit" ? "Deposit" : p.kind === "refund" ? L("ပြန်အမ်း", "Refund") : L("ပေးချေမှု", "Payment")} · {methodLabel(p.method)} · {p.at.slice(0, 10)}</span>
            <span className="tnum">{fmt(p.amount)} {s.settings.currency}</span></div>)}
          {row(L("ပေးချေပြီး စုစုပေါင်း", "Total paid"), c.paid)}
          {row(L("လက်ကျန်", "Balance"), c.balance, true)}
          {!stay.checkedOutAt && <div className="mt-4 flex flex-wrap gap-2 print:hidden">
            <Btn variant="soft" onClick={() => { setErr(""); setItem({ label: "", qty: 1, amount: 0 }); }}>+ {L("အပိုဝန်ဆောင်မှု", "Extra item")}</Btn>
            <Btn variant="soft" onClick={() => { setErr(""); setDisc(stay.discount); }}>{L("လျှော့ဈေး", "Discount")}</Btn>
            <Btn onClick={() => { setErr(""); setPay({ amount: Math.max(0, Math.round(c.balance)), method: "cash", kind: "payment" }); }}>{L("ငွေလက်ခံရန်", "Take payment")}</Btn>
            <Btn variant="ghost" onClick={() => { setErr(""); setPay({ amount: 0, method: "cash", kind: "refund" }); }}>{L("ပြန်အမ်းရန်", "Refund")}</Btn>
            <Btn variant="ghost" onClick={() => window.print()}>{L("Invoice Print", "Print invoice")}</Btn>
          </div>}
          {stay.checkedOutAt && <div className="mt-4 print:hidden"><Btn variant="ghost" onClick={() => window.print()}>{L("Invoice Print", "Print invoice")}</Btn></div>}
        </div>; })()}
    </div>}
    {item && stay && <Sheet title={L("အပိုဝန်ဆောင်မှု ထည့်ရန်", "Add extra item")} onClose={() => setItem(null)}>
      <div className="mb-3 flex flex-wrap gap-1.5">{quickItems.map(qi =>
        <button key={qi} type="button" onClick={() => setItem({ ...item, label: qi })} className={`pressable min-h-11 rounded-full px-3.5 text-sm font-semibold ${item.label === qi ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "bg-[var(--surface-muted)]"}`}>{qi}</button>)}</div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label={L("အမည် *", "Label *")}><Input value={item.label} onChange={e => setItem({ ...item, label: e.target.value })} /></Field>
        <Field label={L("အရေအတွက်", "Qty")}><Input type="number" inputMode="numeric" value={item.qty} onChange={e => setItem({ ...item, qty: Number(e.target.value) })} /></Field>
        <Field label={`${L("ဈေး", "Amount")} (${s.settings.currency}) *`}><Input type="number" inputMode="numeric" value={item.amount || ""} onChange={e => setItem({ ...item, amount: Number(e.target.value) })} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={() => {
        if (!item.label.trim()) return setErr(L("အမည် ဖြည့်ပါ", "Enter label"));
        if (!(item.amount > 0) || !(item.qty > 0)) return setErr(L("ဈေးနှင့် အရေအတွက် မှန်မှန်ဖြည့်ပါ", "Enter valid qty and amount"));
        set(p => ({ ...p, folioItems: [...p.folioItems, { id: uid(), stayId: stay.id, label: item.label.trim(), qty: item.qty, amount: item.amount, at: new Date().toISOString() }] }));
        setItem(null); toast(L("ထည့်ပြီးပြီ", "Item added")); }}>{L("ထည့်ရန်", "Add")}</Btn></Sheet>}
    {disc !== null && stay && <Sheet title={L("လျှော့ဈေး", "Discount")} onClose={() => setDisc(null)}>
      <Field label={`${L("လျှော့ဈေး ပမာဏ", "Discount amount")} (${s.settings.currency})`}>
        <Input type="number" inputMode="numeric" value={disc || ""} onChange={e => setDisc(Number(e.target.value))} /></Field>
      <Btn className="mt-4 w-full" onClick={() => {
        set(p => ({ ...p, stays: p.stays.map(x => x.id === stay.id ? { ...x, discount: Math.max(0, disc) } : x) }));
        setDisc(null); toast(L("လျှော့ဈေး သိမ်းပြီးပြီ", "Discount saved")); }}>{L("သိမ်းရန်", "Save")}</Btn></Sheet>}
    {pay && stay && <Sheet title={pay.kind === "refund" ? L("ပြန်အမ်းရန်", "Refund") : L("ငွေလက်ခံရန်", "Take payment")} onClose={() => setPay(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={`${L("ပမာဏ", "Amount")} (${s.settings.currency}) *`}><Input type="number" inputMode="numeric" value={pay.amount || ""} onChange={e => setPay({ ...pay, amount: Number(e.target.value) })} /></Field>
        <Field label={L("ငွေချေနည်း", "Method")}><Select value={pay.method} onChange={v => setPay({ ...pay, method: v as PayMethod })}
          options={(["cash", "mobile", "card", "bank"] as PayMethod[]).map(m => ({ value: m, label: methodLabel(m) }))} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={() => {
        if (!(pay.amount > 0)) return setErr(L("ပမာဏ မှန်မှန်ဖြည့်ပါ", "Enter a valid amount"));
        set(p => ({ ...p, payments: [...p.payments, { id: uid(), stayId: stay.id, amount: pay.kind === "refund" ? -pay.amount : pay.amount, method: pay.method, kind: pay.kind, at: new Date().toISOString(), note: "" }] }));
        setPay(null); toast(pay.kind === "refund" ? L("ပြန်အမ်းပြီးပြီ", "Refunded") : L("ငွေလက်ခံပြီးပြီ", "Payment recorded")); }}>
        {pay.kind === "refund" ? L("ပြန်အမ်းရန်", "Refund") : L("လက်ခံရန်", "Record payment")}</Btn></Sheet>}
  </div>;
}
