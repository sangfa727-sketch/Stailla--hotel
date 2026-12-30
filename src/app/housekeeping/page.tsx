"use client";
import { useState } from "react";
import { Btn, Chip, Confirm, Empty, Field, Input, PageHead, Select, Sheet, useL } from "@/components/kit";
import { uid, useStore, type HkStatus, type Maintenance } from "@/lib/store";
export default function HousekeepingPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [form, setForm] = useState<Maintenance | null>(null); const [err, setErr] = useState("");
  const [del, setDel] = useState<Maintenance | null>(null);
  const hkLabel = (h: HkStatus) => ({ clean: L("သန့်ရှင်းပြီး", "Clean"), dirty: L("သန့်ရှင်းရန်လို", "Needs cleaning"), inspected: L("စစ်ဆေးပြီး", "Inspected") })[h];
  const hkTone = { clean: "green", dirty: "amber", inspected: "blue" } as const;
  const setHk = (roomId: string, hk: HkStatus) => {
    set(p => ({ ...p, rooms: p.rooms.map(r => r.id === roomId ? { ...r, hk, status: hk === "dirty" ? (r.status === "occupied" ? r.status : "dirty" as const) : (r.status === "dirty" ? "vacant" as const : r.status) } : r) }));
    toast(`${L("အခန်း", "Room")} ${s.rooms.find(r => r.id === roomId)?.number} — ${hkLabel(hk)}`); };
  const assign = (roomId: string, staffId: string) =>
    set(p => ({ ...p, rooms: p.rooms.map(r => r.id === roomId ? { ...r, assignedTo: staffId } : r) }));
  const saveTicket = () => { if (!form) return;
    if (!form.roomId) return setErr(L("အခန်း ရွေးပါ", "Choose a room"));
    if (!form.issue.trim()) return setErr(L("ပြဿနာ ဖြည့်ပါ", "Describe the issue"));
    set(p => ({ ...p, maintenance: p.maintenance.some(m => m.id === form.id) ? p.maintenance.map(m => m.id === form.id ? form : m) : [...p.maintenance, form] }));
    setForm(null); toast(L("Maintenance မှတ်တမ်း သိမ်းပြီးပြီ", "Ticket saved")); };
  const priLabel = (p: string) => ({ low: L("နိမ့်", "Low"), medium: L("အလယ်", "Medium"), high: L("မြင့်", "High") })[p as "low"] || p;
  const stLabel = (st: string) => ({ open: L("ဖွင့်ထား", "Open"), in_progress: L("လုပ်နေဆဲ", "In progress"), done: L("ပြီးပြီ", "Done") })[st as "open"] || st;
  return <div>
    <PageHead title={L("သန့်ရှင်းရေး", "Housekeeping")} sub={L("အခန်းသန့်ရှင်းမှု အခြေအနေ၊ တာဝန်ခွဲဝေမှုနှင့် Maintenance", "Cleaning status, assignments and maintenance")}
      action={<Btn onClick={() => { setErr(""); setForm({ id: uid(), roomId: s.rooms[0]?.id || "", issue: "", priority: "medium", status: "open", at: new Date().toISOString() }); }}>+ Maintenance</Btn>} />
    {s.rooms.length === 0 ? <Empty title={L("အခန်း မထည့်ရသေးပါ", "No rooms yet")} />
    : <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{s.rooms.map((r, i) =>
      <div key={r.id} className="card rise p-4" style={{ "--i": i % 8 } as React.CSSProperties}>
        <div className="flex items-start justify-between gap-2">
          <p className="tnum text-xl font-bold leading-[1.4]">{L("အခန်း", "Room")} {r.number}</p>
          <Chip tone={hkTone[r.hk]}>{hkLabel(r.hk)}</Chip></div>
        <p className="text-sm leading-[1.7] text-[var(--muted)]">{s.roomTypes.find(t => t.id === r.roomTypeId)?.name || "—"} · {r.status}</p>
        <div className="mt-3"><Select value={r.assignedTo} onChange={v => assign(r.id, v)}
          options={[{ value: "", label: L("တာဝန်ခံ မသတ်မှတ်ရသေး", "Unassigned") }, ...s.staff.map(st => ({ value: st.id, label: st.name }))]} /></div>
        <div className="mt-2 flex gap-1.5">
          {(["dirty", "clean", "inspected"] as HkStatus[]).filter(h => h !== r.hk).map(h =>
            <button key={h} type="button" onClick={() => setHk(r.id, h)} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--surface-muted)] px-2 text-xs font-semibold leading-[1.6]">{hkLabel(h)}</button>)}
        </div></div>)}</div>}
    <h2 className="mb-3 mt-8 text-lg font-bold leading-[1.7]">Maintenance ({s.maintenance.filter(m => m.status !== "done").length} {L("ဖွင့်ထား", "open")})</h2>
    {s.maintenance.length === 0 ? <Empty title={L("Maintenance မှတ်တမ်း မရှိပါ", "No maintenance tickets")} />
    : <div className="grid gap-3 lg:grid-cols-2">{s.maintenance.map(m =>
      <div key={m.id} className="card p-4">
        <div className="flex flex-wrap items-start justify-between gap-2 leading-[1.65]">
          <div><p className="font-semibold">{L("အခန်း", "Room")} {s.rooms.find(r => r.id === m.roomId)?.number || "—"} — {m.issue}</p>
            <p className="text-sm text-[var(--muted)]">{L("ဦးစားပေး", "Priority")}: {priLabel(m.priority)} · {m.at.slice(0, 10)}</p></div>
          <Chip tone={m.status === "done" ? "green" : m.status === "in_progress" ? "blue" : "amber"}>{stLabel(m.status)}</Chip></div>
        <div className="mt-3 flex gap-1.5">
          {(["open", "in_progress", "done"] as const).filter(st => st !== m.status).map(st =>
            <button key={st} type="button" onClick={() => { set(p => ({ ...p, maintenance: p.maintenance.map(x => x.id === m.id ? { ...x, status: st } : x) })); toast(stLabel(st)); }}
              className="pressable min-h-11 flex-1 rounded-xl bg-[var(--surface-muted)] px-2 text-xs font-semibold">{stLabel(st)}</button>)}
          <button type="button" onClick={() => { setErr(""); setForm({ ...m }); }} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--accent-soft)] px-2 text-xs font-semibold text-[var(--accent)]">{L("ပြင်", "Edit")}</button>
          <button type="button" onClick={() => setDel(m)} className="pressable min-h-11 flex-1 rounded-xl bg-rose-500/10 px-2 text-xs font-semibold text-rose-500">{L("ဖျက်", "Delete")}</button>
        </div></div>)}</div>}
    {form && <Sheet title={s.maintenance.some(m => m.id === form.id) ? L("Maintenance ပြင်ရန်", "Edit ticket") : L("Maintenance အသစ်", "New ticket")} onClose={() => setForm(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("အခန်း *", "Room *")}><Select value={form.roomId} onChange={v => setForm({ ...form, roomId: v })} options={s.rooms.map(r => ({ value: r.id, label: `${L("အခန်း", "Room")} ${r.number}` }))} placeholder={L("ရွေးပါ", "Choose")} /></Field>
        <Field label={L("ဦးစားပေး", "Priority")}><Select value={form.priority} onChange={v => setForm({ ...form, priority: v as Maintenance["priority"] })} options={(["low", "medium", "high"] as const).map(p => ({ value: p, label: priLabel(p) }))} /></Field>
        <Field label={L("ပြဿနာ *", "Issue *")} className="sm:col-span-2"><Input value={form.issue} onChange={e => setForm({ ...form, issue: e.target.value })} placeholder={L("ဥပမာ — Aircon မအေး", "e.g. AC not cooling")} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={saveTicket}>{L("သိမ်းရန်", "Save")}</Btn></Sheet>}
    {del && <Confirm title={L("ဖျက်မှာ သေချာလား", "Delete?")} body={del.issue} confirmLabel={L("ဖျက်ရန်", "Delete")} onClose={() => setDel(null)}
      onConfirm={() => { set(p => ({ ...p, maintenance: p.maintenance.filter(m => m.id !== del.id) })); toast(L("ဖျက်ပြီးပြီ", "Deleted")); }} />}
  </div>;
}
