"use client";
import { useState } from "react";
import { Btn, Chip, Confirm, Empty, Field, Input, PageHead, Select, Sheet, useL } from "@/components/kit";
import { uid, useStore, type Role, type Staff } from "@/lib/store";
export const roleLabel = (r: Role, L: (a: string, b: string) => string) =>
  ({ owner: L("ပိုင်ရှင်", "Owner"), manager: "Manager", front_desk: "Front Desk", housekeeping: "Housekeeping" })[r];
export default function StaffPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [form, setForm] = useState<Staff | null>(null); const [del, setDel] = useState<Staff | null>(null); const [err, setErr] = useState("");
  const save = () => { if (!form) return;
    if (!form.name.trim()) return setErr(L("အမည် ဖြည့်ပါ", "Enter name"));
    if (!/^\d{4,6}$/.test(form.pin)) return setErr(L("PIN က ဂဏန်း ၄–၆ လုံး ဖြစ်ရပါမယ်", "PIN must be 4–6 digits"));
    set(p => ({ ...p, staff: p.staff.some(x => x.id === form.id) ? p.staff.map(x => x.id === form.id ? form : x) : [...p.staff, form] }));
    setForm(null); toast(L("ဝန်ထမ်း သိမ်းပြီးပြီ", "Staff saved")); };
  return <div>
    <PageHead title={L("ဝန်ထမ်း / Role", "Staff / Roles")} sub={L("ဝန်ထမ်းနှင့် PIN Login စီမံရန်", "Manage staff and PIN login")}
      action={<Btn onClick={() => { setErr(""); setForm({ id: uid(), name: "", role: "front_desk", pin: "", phone: "" }); }}>+ {L("ဝန်ထမ်းအသစ်", "New staff")}</Btn>} />
    <div className="mb-5 flex flex-wrap gap-2">
      {(["owner", "manager", "front_desk", "housekeeping"] as Role[]).map(r =>
        <span key={r} className="card px-4 py-2.5 text-sm font-semibold leading-[1.7]">{roleLabel(r, L)} · <span className="tnum text-[var(--accent)]">{s.staff.filter(x => x.role === r).length}</span></span>)}
    </div>
    {s.staff.length === 0 ? <Empty title={L("ဝန်ထမ်း မထည့်ရသေးပါ", "No staff yet")}
        hint={L("ပထမဆုံး ဝန်ထမ်း (ပိုင်ရှင်) ဖန်တီးပြီး PIN သတ်မှတ်ပါ — Login မှာ အဲ့ PIN နဲ့ ဝင်နိုင်ပါမယ်။", "Create the first staff (owner) with a PIN — login uses that PIN.")}
        action={<Btn onClick={() => { setErr(""); setForm({ id: uid(), name: "", role: "owner", pin: "", phone: "" }); }}>+ {L("ပိုင်ရှင် ဖန်တီးရန်", "Create owner")}</Btn>} />
    : <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{s.staff.map((st, i) =>
      <div key={st.id} className="card rise p-4" style={{ "--i": i % 8 } as React.CSSProperties}>
        <div className="flex items-start gap-3">
          <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] font-bold text-white">{st.name.trim().charAt(0).toUpperCase()}</span>
          <div className="min-w-0 leading-[1.65]"><p className="truncate font-semibold">{st.name}</p>
            <p className="text-sm text-[var(--muted)]">{st.phone || "—"}</p></div>
          <Chip tone={s.currentStaffId === st.id ? "green" : "blue"}>{s.currentStaffId === st.id ? L("Login ဝင်ထား", "Logged in") : roleLabel(st.role, L)}</Chip>
        </div>
        <div className="mt-3 flex gap-1.5">
          <button type="button" onClick={() => { setErr(""); setForm({ ...st }); }} className="pressable min-h-11 flex-1 rounded-xl bg-[var(--accent-soft)] px-2 text-xs font-semibold text-[var(--accent)]">{L("ပြင်", "Edit")}</button>
          <button type="button" onClick={() => setDel(st)} className="pressable min-h-11 flex-1 rounded-xl bg-rose-500/10 px-2 text-xs font-semibold text-rose-500">{L("ဖျက်", "Delete")}</button>
        </div></div>)}</div>}
    {form && <Sheet title={s.staff.some(x => x.id === form.id) ? L("ဝန်ထမ်း ပြင်ရန်", "Edit staff") : L("ဝန်ထမ်းအသစ်", "New staff")} onClose={() => setForm(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("အမည် *", "Name *")}><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label={L("ဖုန်း", "Phone")}><Input inputMode="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></Field>
        <Field label="Role"><Select value={form.role} onChange={v => setForm({ ...form, role: v as Role })}
          options={(["owner", "manager", "front_desk", "housekeeping"] as Role[]).map(r => ({ value: r, label: roleLabel(r, L) }))} /></Field>
        <Field label="PIN (4–6) *"><Input inputMode="numeric" type="password" value={form.pin} onChange={e => setForm({ ...form, pin: e.target.value.replace(/\D/g, "").slice(0, 6) })} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={save}>{L("သိမ်းရန်", "Save")}</Btn></Sheet>}
    {del && <Confirm title={L("ဖျက်မှာ သေချာလား", "Delete?")} body={L(`ဝန်ထမ်း "${del.name}" ကို ဖျက်ပါမယ်။`, `Delete staff "${del.name}"?`)}
      confirmLabel={L("ဖျက်ရန်", "Delete")} onClose={() => setDel(null)}
      onConfirm={() => { set(p => ({ ...p, staff: p.staff.filter(x => x.id !== del.id), currentStaffId: p.currentStaffId === del.id ? "" : p.currentStaffId })); toast(L("ဖျက်ပြီးပြီ", "Deleted")); }} />}
  </div>;
}
