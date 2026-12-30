"use client";
import { useMemo, useState } from "react";
import { Btn, Chip, Confirm, Empty, Field, Input, PageHead, SearchBox, Sheet, Textarea, useL } from "@/components/kit";
import { fmt, uid, useStore, type Guest } from "@/lib/store";
export default function GuestsPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [q, setQ] = useState(""); const [form, setForm] = useState<Guest | null>(null);
  const [detail, setDetail] = useState<Guest | null>(null); const [del, setDel] = useState<Guest | null>(null); const [err, setErr] = useState("");
  const guests = useMemo(() => s.guests.filter(g => (g.name + g.phone + g.idDoc).toLowerCase().includes(q.toLowerCase())), [s.guests, q]);
  const save = () => { if (!form) return;
    if (!form.name.trim()) return setErr(L("အမည် ဖြည့်ပါ", "Enter name"));
    set(p => ({ ...p, guests: p.guests.some(g => g.id === form.id) ? p.guests.map(g => g.id === form.id ? form : g) : [...p.guests, form] }));
    setForm(null); toast(L("Guest သိမ်းပြီးပြီ", "Guest saved")); };
  const staysOf = (id: string) => s.stays.filter(st => st.guestId === id);
  return <div>
    <PageHead title={L("Guest များ", "Guests")} sub={L("ဧည့်သည် မှတ်တမ်း စီမံရန်", "Manage guest records")}
      action={<Btn onClick={() => { setErr(""); setForm({ id: uid(), name: "", phone: "", idDoc: "", address: "", nationality: "", notes: "" }); }}>+ {L("Guest အသစ်", "New guest")}</Btn>} />
    <div className="mb-4"><SearchBox value={q} onChange={setQ} placeholder={L("အမည် / ဖုန်း / မှတ်ပုံတင် ရှာရန်", "Search name / phone / ID")} /></div>
    {s.guests.length === 0 ? <Empty title={L("Guest မရှိသေးပါ", "No guests yet")} hint={L("Guest အသစ် ထည့်ပါ၊ သို့မဟုတ် Booking တင်ရင်း ထည့်နိုင်ပါတယ်။", "Add a guest, or create one while booking.")}
        action={<Btn onClick={() => { setErr(""); setForm({ id: uid(), name: "", phone: "", idDoc: "", address: "", nationality: "", notes: "" }); }}>+ {L("Guest အသစ်", "New guest")}</Btn>} />
    : guests.length === 0 ? <Empty title={L("ရှာတွေ့မှု မရှိပါ", "No matching guests")} />
    : <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{guests.map((g, i) =>
      <div key={g.id} className="card rise p-4" style={{ "--i": i % 8 } as React.CSSProperties}>
        <div className="flex items-start gap-3">
          <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] font-bold text-white">{g.name.trim().charAt(0).toUpperCase() || "?"}</span>
          <div className="min-w-0 leading-[1.65]"><p className="truncate font-semibold">{g.name}</p>
            <p className="truncate text-sm text-[var(--muted)]">{g.phone || "—"}{g.idDoc ? ` · ${g.idDoc}` : ""}</p>
            <p className="text-xs text-[var(--faint)]">{L("တည်းခိုမှု", "Stays")}: {staysOf(g.id).length}</p></div>
        </div>
        <div className="mt-3 flex gap-1.5">
          <button type="button" onClick={() => setDetail(g)} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--surface-muted)] px-2 text-xs font-semibold">{L("အသေးစိတ်", "Detail")}</button>
          <button type="button" onClick={() => { setErr(""); setForm({ ...g }); }} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--accent-soft)] px-2 text-xs font-semibold text-[var(--accent)]">{L("ပြင်", "Edit")}</button>
          <button type="button" onClick={() => setDel(g)} className="pressable min-h-11 flex-1 rounded-xl bg-rose-500/10 px-2 text-xs font-semibold text-rose-500">{L("ဖျက်", "Delete")}</button>
        </div></div>)}</div>}
    {form && <Sheet title={s.guests.some(g => g.id === form.id) ? L("Guest ပြင်ရန်", "Edit guest") : L("Guest အသစ်", "New guest")} onClose={() => setForm(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("အမည် *", "Name *")} className="sm:col-span-2"><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label={L("ဖုန်း", "Phone")}><Input inputMode="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></Field>
        <Field label={L("မှတ်ပုံတင် / Passport", "NRC / Passport")}><Input value={form.idDoc} onChange={e => setForm({ ...form, idDoc: e.target.value })} /></Field>
        <Field label={L("နိုင်ငံသား", "Nationality")}><Input value={form.nationality} onChange={e => setForm({ ...form, nationality: e.target.value })} /></Field>
        <Field label={L("နေရပ်လိပ်စာ", "Address")}><Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></Field>
        <Field label={L("မှတ်ချက်", "Notes")} className="sm:col-span-2"><Textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={save}>{L("သိမ်းရန်", "Save")}</Btn></Sheet>}
    {detail && <Sheet title={detail.name} onClose={() => setDetail(null)}>
      <div className="space-y-2 leading-[1.85]">
        <p>{L("ဖုန်း", "Phone")}: {detail.phone || "—"}</p>
        <p>{L("မှတ်ပုံတင် / Passport", "NRC / Passport")}: {detail.idDoc || "—"}</p>
        <p>{L("နိုင်ငံသား", "Nationality")}: {detail.nationality || "—"}</p>
        <p>{L("နေရပ်လိပ်စာ", "Address")}: {detail.address || "—"}</p>
        {detail.notes && <p>{L("မှတ်ချက်", "Notes")}: {detail.notes}</p>}
      </div>
      <h3 className="mb-2 mt-5 font-semibold">{L("တည်းခိုမှု မှတ်တမ်း", "Stay history")}</h3>
      {staysOf(detail.id).length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("တည်းခိုမှု မရှိသေးပါ", "No stays yet")}</p>
      : <div className="space-y-2">{staysOf(detail.id).map(st => <div key={st.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.7]">
          <span>{L("အခန်း", "Room")} {s.rooms.find(r => r.id === st.roomId)?.number || "—"} · {st.checkIn} → {st.checkOut}</span>
          <Chip tone={st.checkedOutAt ? "muted" : "green"}>{st.checkedOutAt ? L("ထွက်ပြီး", "Checked out") : L("တည်းခိုနေ", "In-house")}</Chip>
          <span className="tnum text-sm font-semibold">{fmt(st.rate)} {s.settings.currency}</span></div>)}</div>}
    </Sheet>}
    {del && <Confirm title={L("ဖျက်မှာ သေချာလား", "Delete?")} body={L(`Guest "${del.name}" ကို ဖျက်ပါမယ်။`, `Delete guest "${del.name}"?`)}
      confirmLabel={L("ဖျက်ရန်", "Delete")} onClose={() => setDel(null)}
      onConfirm={() => { set(p => ({ ...p, guests: p.guests.filter(g => g.id !== del.id) })); toast(L("ဖျက်ပြီးပြီ", "Deleted")); }} />}
  </div>;
}
