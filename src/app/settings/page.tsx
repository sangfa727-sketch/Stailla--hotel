"use client";
import { useRef, useState } from "react";
import { Btn, Confirm, Field, Input, PageHead, Select, useL } from "@/components/kit";
import { emptyState, useStore, type Settings, type State } from "@/lib/store";
export default function SettingsPage() {
  const L = useL(); const { s, set, replace, toast } = useStore();
  const [form, setForm] = useState<Settings>(s.settings);
  const [reset, setReset] = useState(false); const fileRef = useRef<HTMLInputElement>(null);
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `stailla-hotel-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
    toast(L("Backup file ထုတ်ပြီးပြီ", "Backup downloaded"));
  };
  const importJson = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as State;
      if (!data || typeof data !== "object" || !("settings" in data)) throw new Error("bad");
      replace(data); setForm({ ...emptyState.settings, ...data.settings });
      toast(L("Backup ပြန်ထည့်ပြီးပြီ", "Backup restored"));
    } catch { toast(L("File မှားနေပါတယ် — Backup JSON ပဲ ရွေးပါ", "Invalid file — choose a backup JSON")); }
  };
  return <div>
    <PageHead title="Settings" sub={L("ဟိုတယ်အချက်အလက်၊ အခွန်နှင့် Backup စီမံရန်", "Hotel info, tax and backup")} />
    <section className="card rise p-4 sm:p-5">
      <h2 className="mb-4 font-semibold leading-[1.8]">{L("ဟိုတယ်အချက်အလက်", "Hotel information")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("ဟိုတယ်အမည်", "Hotel name")}><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label={L("ဖုန်း", "Phone")}><Input inputMode="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></Field>
        <Field label={L("လိပ်စာ", "Address")} className="sm:col-span-2"><Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></Field>
        <Field label={L("ငွေကြေး", "Currency")}><Select value={form.currency} onChange={v => setForm({ ...form, currency: v })}
          options={["MMK", "USD", "THB", "CNY", "SGD"].map(c => ({ value: c, label: c }))} /></Field>
        <Field label="Check-in / Check-out"><div className="flex items-center gap-2">
          <Input type="time" value={form.checkInTime} onChange={e => setForm({ ...form, checkInTime: e.target.value })} />
          <span className="text-[var(--muted)]">→</span>
          <Input type="time" value={form.checkOutTime} onChange={e => setForm({ ...form, checkOutTime: e.target.value })} /></div></Field>
        <Field label={`${L("အခွန်", "Tax")} %`}><Input type="number" inputMode="decimal" value={form.taxPct || ""} onChange={e => setForm({ ...form, taxPct: Number(e.target.value) })} /></Field>
        <Field label="Service charge %"><Input type="number" inputMode="decimal" value={form.servicePct || ""} onChange={e => setForm({ ...form, servicePct: Number(e.target.value) })} /></Field>
      </div>
      <Btn className="mt-4" onClick={() => { set(p => ({ ...p, settings: form })); toast(L("Settings သိမ်းပြီးပြီ", "Settings saved")); }}>{L("သိမ်းရန်", "Save settings")}</Btn>
    </section>
    <section className="card rise mt-4 p-4 sm:p-5">
      <h2 className="mb-2 font-semibold leading-[1.8]">Backup / Restore (JSON)</h2>
      <p className="mb-4 max-w-2xl text-sm leading-[1.85] text-[var(--muted)]">
        {L("Database မချိတ်ရသေးလို့ ဒီ Backup file က တစ်ခုတည်းသော သိမ်းဆည်းမှုပါ။ အလုပ်မပိတ်ခင် Backup ထုတ်ထားပါ။ နောက်တစ်ခါ Import ပြန်ထည့်ရင် အကုန် ပြန်ရပါမယ်။",
          "With no database yet, this backup file is the only persistence. Export before closing; import restores everything.")}</p>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={exportJson}>{L("Backup ထုတ်ရန် (Download)", "Export backup")}</Btn>
        <Btn variant="ghost" onClick={() => fileRef.current?.click()}>{L("Backup ပြန်ထည့်ရန် (Import)", "Import backup")}</Btn>
        <input ref={fileRef} type="file" accept="application/json" className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) importJson(f); e.target.value = ""; }} />
        <Btn variant="danger" onClick={() => setReset(true)}>{L("Data အကုန် ရှင်းရန်", "Clear all data")}</Btn>
      </div>
      <p className="tnum mt-4 text-sm leading-[1.8] text-[var(--muted)]">
        {L("အခန်း", "Rooms")} {s.rooms.length} · Booking {s.reservations.length} · Guest {s.guests.length} · {L("ဝန်ထမ်း", "Staff")} {s.staff.length}</p>
    </section>
    {reset && <Confirm title={L("Data အကုန် ရှင်းမှာ သေချာလား", "Clear all data?")}
      body={L("ထည့်ထားသမျှ အကုန် ပျောက်ပါမယ်။ Backup မထုတ်ထားရင် ပြန်မရပါ။", "Everything entered will be lost. Without a backup it cannot be recovered.")}
      confirmLabel={L("ရှင်းရန်", "Clear all")} onClose={() => setReset(false)}
      onConfirm={() => { replace(emptyState); setForm(emptyState.settings); toast(L("ရှင်းပြီးပြီ", "Cleared")); }} />}
  </div>;
}
