"use client";
import Link from "next/link";
import { useState } from "react";
import { Btn, Empty, PageHead, Select, useL } from "@/components/kit";
import { useStore } from "@/lib/store";
import { roleLabel } from "../staff/page";
export default function LoginPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [staffId, setStaffId] = useState(""); const [pin, setPin] = useState(""); const [err, setErr] = useState("");
  const current = s.staff.find(x => x.id === s.currentStaffId);
  const press = (d: string) => { setErr(""); setPin(p => (p + d).slice(0, 6)); };
  const login = () => {
    const st = s.staff.find(x => x.id === (staffId || s.staff[0]?.id));
    if (!st) return;
    if (st.pin !== pin) return setErr(L("PIN မှားနေပါတယ်", "Wrong PIN"));
    set(p => ({ ...p, currentStaffId: st.id })); setPin("");
    toast(L(`${st.name} — Login ဝင်ပြီးပြီ`, `Logged in as ${st.name}`));
  };
  return <div className="mx-auto max-w-md">
    <PageHead title="Login" sub={L("ဝန်ထမ်း PIN နဲ့ ဝင်ရန် (ဒီ session အတွင်းပဲ)", "Staff PIN login (this session only)")} />
    {s.staff.length === 0 ? <Empty title={L("ဝန်ထမ်း မရှိသေးလို့ Login ဝင်လို့ မရသေးပါ", "No staff yet — login unavailable")}
        hint={L("အရင် ဝန်ထမ်း/ပိုင်ရှင် ဖန်တီးပြီး PIN သတ်မှတ်ပါ။", "Create the first staff/owner with a PIN first.")}
        action={<Link href="/staff"><Btn>{L("ဝန်ထမ်း ဖန်တီးရန်", "Create staff")}</Btn></Link>} />
    : <div className="card rise p-5">
        {current && <div className="mb-4 flex items-center justify-between gap-2 rounded-2xl bg-[var(--accent-soft)] px-4 py-3 leading-[1.75]">
          <p><span className="font-semibold">{current.name}</span> · {roleLabel(current.role, L)}</p>
          <Btn variant="ghost" onClick={() => { set(p => ({ ...p, currentStaffId: "" })); toast(L("Logout ပြီးပြီ", "Logged out")); }}>Logout</Btn>
        </div>}
        <Select value={staffId || s.staff[0].id} onChange={v => { setStaffId(v); setPin(""); }}
          options={s.staff.map(x => ({ value: x.id, label: `${x.name} · ${roleLabel(x.role, L)}` }))} />
        <div className="my-5 flex justify-center gap-2.5" aria-label="PIN">
          {[0, 1, 2, 3, 4, 5].map(i =>
            <span key={i} className={`h-3.5 w-3.5 rounded-full transition-all ${pin.length > i ? "scale-110 bg-[var(--accent)] shadow-[0_0_10px_var(--accent-glow)]" : "bg-[var(--border-strong)]"}`} />)}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((d, i) =>
            d === "" ? <span key={i} /> :
            <button key={i} type="button" onClick={() => d === "⌫" ? setPin(p => p.slice(0, -1)) : press(d)}
              className="pressable tnum min-h-14 rounded-2xl bg-[var(--surface-muted)] text-xl font-bold">{d}</button>)}
        </div>
        {err && <p className="mt-3 text-center text-sm font-medium text-rose-500">{err}</p>}
        <Btn className="mt-4 w-full" disabled={pin.length < 4} onClick={login}>{L("Login ဝင်ရန်", "Log in")}</Btn>
      </div>}
  </div>;
}
