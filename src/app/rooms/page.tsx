"use client";
import { useMemo, useState } from "react";
import { Btn, Chip, Confirm, Empty, Field, Input, PageHead, SearchBox, Select, Sheet, Toggle, useL } from "@/components/kit";
import { fmt, uid, useStore, type Room, type RoomStatus, type RoomType } from "@/lib/store";
const tone = { vacant: "green", occupied: "blue", dirty: "amber", maintenance: "rose" } as const;
export default function RoomsPage() {
  const L = useL(); const { s, set, toast } = useStore();
  const [q, setQ] = useState(""); const [fS, setFS] = useState("all"); const [fT, setFT] = useState("all");
  const [tf, setTf] = useState<RoomType | null>(null); const [rf, setRf] = useState<Room | null>(null);
  const [bulk, setBulk] = useState(false); const [err, setErr] = useState("");
  const [del, setDel] = useState<{ kind: string; id: string; label: string } | null>(null);
  const [bFrom, setBFrom] = useState("101"); const [bTo, setBTo] = useState("110"); const [bType, setBType] = useState(""); const [bFloor, setBFloor] = useState("");
  const sl = (st: RoomStatus) => ({ vacant: L("လွတ်", "Vacant"), occupied: L("တည်းခိုနေ", "Occupied"), dirty: L("သန့်ရှင်းရန်လို", "Needs cleaning"), maintenance: L("ပြင်ဆင်နေ", "Maintenance") })[st];
  const tn = (id: string) => s.roomTypes.find(t => t.id === id)?.name || "—";
  const rooms = useMemo(() => s.rooms.filter(r => (fS === "all" || r.status === fS) && (fT === "all" || r.roomTypeId === fT) && (r.number + tn(r.roomTypeId)).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true })), [s.rooms, s.roomTypes, q, fS, fT]);
  const newType = () => { setErr(""); setTf({ id: uid(), name: "", price: 0, capacity: 2, beds: "", breakfast: false, extraBedPrice: 0 }); };
  const saveType = () => { if (!tf) return;
    if (!tf.name.trim()) return setErr(L("အမျိုးအစားအမည် ဖြည့်ပါ", "Enter type name"));
    if (!(tf.price > 0)) return setErr(L("ဈေးနှုန်း မှန်မှန်ဖြည့်ပါ", "Enter a valid price"));
    set(p => ({ ...p, roomTypes: p.roomTypes.some(t => t.id === tf.id) ? p.roomTypes.map(t => t.id === tf.id ? tf : t) : [...p.roomTypes, tf] }));
    setTf(null); toast(L("အခန်းအမျိုးအစား သိမ်းပြီးပြီ", "Room type saved")); };
  const saveRoom = () => { if (!rf) return;
    if (!rf.number.trim()) return setErr(L("အခန်းနံပါတ် ဖြည့်ပါ", "Enter room number"));
    if (!rf.roomTypeId) return setErr(L("အမျိုးအစား ရွေးပါ", "Choose a room type"));
    if (s.rooms.some(r => r.id !== rf.id && r.number.trim() === rf.number.trim())) return setErr(L("ဒီအခန်းနံပါတ် ရှိပြီးသားပါ", "Room number already exists"));
    set(p => ({ ...p, rooms: p.rooms.some(r => r.id === rf.id) ? p.rooms.map(r => r.id === rf.id ? rf : r) : [...p.rooms, rf] }));
    setRf(null); toast(L("အခန်း သိမ်းပြီးပြီ", "Room saved")); };
  const doBulk = () => { const a = parseInt(bFrom), b = parseInt(bTo);
    if (!bType) return setErr(L("အမျိုးအစား ရွေးပါ", "Choose a room type"));
    if (isNaN(a) || isNaN(b) || b < a || b - a > 200) return setErr(L("နံပါတ်အပိုင်းအခြား မှားနေပါတယ်", "Invalid number range"));
    const ex = new Set(s.rooms.map(r => r.number)); const added: Room[] = [];
    for (let n = a; n <= b; n++) if (!ex.has(String(n))) added.push({ id: uid(), number: String(n), roomTypeId: bType, floor: bFloor, status: "vacant", hk: "clean", assignedTo: "", note: "" });
    set(p => ({ ...p, rooms: [...p.rooms, ...added] })); setBulk(false);
    toast(L(`အခန်း ${added.length} ခန်း ထည့်ပြီးပြီ`, `Added ${added.length} rooms`)); };
  const setStatus = (room: Room, status: RoomStatus) => {
    set(p => ({ ...p, rooms: p.rooms.map(r => r.id === room.id ? { ...r, status, hk: status === "dirty" ? "dirty" : status === "vacant" ? "clean" : r.hk } : r) }));
    toast(`${L("အခန်း", "Room")} ${room.number} — ${sl(status)}`); };
  return <div>
    <PageHead title={L("အခန်းများ", "Room Board")} sub={L("အခန်းအမျိုးအစား၊ ဈေးနှုန်းနှင့် အခန်းအခြေအနေ စီမံရန်", "Manage room types, rates and status")}
      action={<><Btn variant="ghost" onClick={newType}>+ {L("အမျိုးအစား", "Type")}</Btn>
        <Btn variant="ghost" onClick={() => { setErr(""); setBType(s.roomTypes[0]?.id || ""); setBulk(true); }}>{L("အများထည့်", "Bulk add")}</Btn>
        <Btn onClick={() => { setErr(""); setRf({ id: uid(), number: "", roomTypeId: s.roomTypes[0]?.id || "", floor: "", status: "vacant", hk: "clean", assignedTo: "", note: "" }); }}>+ {L("အခန်း", "Room")}</Btn></>} />
    {s.roomTypes.length > 0 && <div className="mb-5 flex flex-wrap gap-2">{s.roomTypes.map(t =>
      <div key={t.id} className="card flex items-center gap-3 px-4 py-3">
        <div className="leading-[1.6]"><p className="font-semibold">{t.name}</p>
        <p className="tnum text-sm text-[var(--muted)]">{fmt(t.price)} {s.settings.currency}/{L("ည", "night")} · {t.capacity} {L("ဦး", "guests")}{t.breakfast ? " · " + L("မနက်စာပါ", "breakfast") : ""}</p></div>
        <button type="button" onClick={() => { setErr(""); setTf({ ...t }); }} className="pressable min-h-11 rounded-xl bg-[var(--surface-muted)] px-3 text-sm font-semibold">{L("ပြင်", "Edit")}</button>
        <button type="button" onClick={() => setDel({ kind: "type", id: t.id, label: t.name })} className="pressable min-h-11 rounded-xl bg-rose-500/10 px-3 text-sm font-semibold text-rose-500">{L("ဖျက်", "Delete")}</button>
      </div>)}</div>}
    <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
      <SearchBox value={q} onChange={setQ} placeholder={L("အခန်းနံပါတ် / အမျိုးအစား ရှာရန်", "Search room / type")} />
      <div className="sm:w-44"><Select value={fS} onChange={setFS} options={[{ value: "all", label: L("အခြေအနေ အားလုံး", "All statuses") }, ...(["vacant", "occupied", "dirty", "maintenance"] as RoomStatus[]).map(st => ({ value: st, label: sl(st) }))]} /></div>
      <div className="sm:w-44"><Select value={fT} onChange={setFT} options={[{ value: "all", label: L("အမျိုးအစား အားလုံး", "All types") }, ...s.roomTypes.map(t => ({ value: t.id, label: t.name }))]} /></div>
    </div>
    {s.rooms.length === 0 ? <Empty title={L("အခန်း မထည့်ရသေးပါ", "No rooms yet")} hint={L("အရင် အခန်းအမျိုးအစား ဖန်တီးပြီး အခန်းများ ထည့်ပါ။", "Create a room type first, then add rooms.")}
        action={<Btn onClick={newType}>+ {L("အမျိုးအစား ဖန်တီးရန်", "Create room type")}</Btn>} />
    : rooms.length === 0 ? <Empty title={L("ရှာတွေ့မှု မရှိပါ", "No matching rooms")} />
    : <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{rooms.map((r, i) =>
      <div key={r.id} className="card rise p-4" style={{ "--i": i % 8 } as React.CSSProperties}>
        <div className="flex items-start justify-between gap-2"><p className="tnum text-2xl font-bold leading-[1.3]">{r.number}</p><Chip tone={tone[r.status]}>{sl(r.status)}</Chip></div>
        <p className="mt-1 text-sm leading-[1.7] text-[var(--muted)]">{tn(r.roomTypeId)}{r.floor ? ` · ${L("အထပ်", "Floor")} ${r.floor}` : ""}</p>
        <p className="tnum text-sm font-semibold">{fmt(s.roomTypes.find(t => t.id === r.roomTypeId)?.price || 0)} {s.settings.currency}</p>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {(["vacant", "dirty", "maintenance"] as RoomStatus[]).filter(st => st !== r.status).map(st =>
            <button key={st} type="button" onClick={() => setStatus(r, st)} className="pressable min-h-11 rounded-xl bg-[var(--surface-muted)] px-2 text-xs font-semibold leading-[1.6]">{sl(st)}</button>)}
          <button type="button" onClick={() => { setErr(""); setRf({ ...r }); }} className="pressable min-h-11 rounded-xl bg-[var(--accent-soft)] px-2 text-xs font-semibold text-[var(--accent)]">{L("ပြင်", "Edit")}</button>
        </div></div>)}</div>}
    {tf && <Sheet title={s.roomTypes.some(t => t.id === tf.id) ? L("အမျိုးအစား ပြင်ရန်", "Edit room type") : L("အမျိုးအစား အသစ်", "New room type")} onClose={() => setTf(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("အမျိုးအစားအမည် *", "Type name *")} className="sm:col-span-2"><Input value={tf.name} onChange={e => setTf({ ...tf, name: e.target.value })} placeholder="Deluxe Double" /></Field>
        <Field label={`${L("တစ်ညဈေး", "Price / night")} (${s.settings.currency}) *`}><Input type="number" inputMode="numeric" value={tf.price || ""} onChange={e => setTf({ ...tf, price: Number(e.target.value) })} /></Field>
        <Field label={L("အများဆုံး ဧည့်သည်", "Max guests")}><Input type="number" inputMode="numeric" value={tf.capacity} onChange={e => setTf({ ...tf, capacity: Number(e.target.value) })} /></Field>
        <Field label={L("ကုတင်", "Beds")}><Input value={tf.beds} onChange={e => setTf({ ...tf, beds: e.target.value })} placeholder="1 King" /></Field>
        <Field label={`${L("Extra bed ဈေး", "Extra bed price")} (${s.settings.currency})`}><Input type="number" inputMode="numeric" value={tf.extraBedPrice || ""} onChange={e => setTf({ ...tf, extraBedPrice: Number(e.target.value) })} /></Field>
        <div className="sm:col-span-2"><Toggle label={L("မနက်စာ ပါဝင်သည်", "Breakfast included")} value={tf.breakfast} onChange={v => setTf({ ...tf, breakfast: v })} /></div>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={saveType}>{L("သိမ်းရန်", "Save")}</Btn></Sheet>}
    {rf && <Sheet title={s.rooms.some(r => r.id === rf.id) ? L("အခန်း ပြင်ရန်", "Edit room") : L("အခန်း အသစ်", "New room")} onClose={() => setRf(null)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("အခန်းနံပါတ် *", "Room number *")}><Input value={rf.number} onChange={e => setRf({ ...rf, number: e.target.value })} /></Field>
        <Field label={L("အထပ်", "Floor")}><Input value={rf.floor} onChange={e => setRf({ ...rf, floor: e.target.value })} /></Field>
        <Field label={L("အမျိုးအစား *", "Room type *")} className="sm:col-span-2"><Select value={rf.roomTypeId} onChange={v => setRf({ ...rf, roomTypeId: v })} options={s.roomTypes.map(t => ({ value: t.id, label: `${t.name} — ${fmt(t.price)} ${s.settings.currency}` }))} placeholder={L("အရင် အမျိုးအစား ဖန်တီးပါ", "Create a room type first")} /></Field>
        <Field label={L("အခြေအနေ", "Status")} className="sm:col-span-2"><Select value={rf.status} onChange={v => setRf({ ...rf, status: v as RoomStatus })} options={(["vacant", "occupied", "dirty", "maintenance"] as RoomStatus[]).map(st => ({ value: st, label: sl(st) }))} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <div className="mt-4 flex gap-2">
        {s.rooms.some(r => r.id === rf.id) && <Btn variant="danger" onClick={() => { setDel({ kind: "room", id: rf.id, label: rf.number }); setRf(null); }}>{L("ဖျက်ရန်", "Delete")}</Btn>}
        <Btn className="flex-1" onClick={saveRoom}>{L("သိမ်းရန်", "Save")}</Btn></div></Sheet>}
    {bulk && <Sheet title={L("အခန်းအများ တစ်ပြိုင်တည်း ထည့်ရန်", "Bulk add rooms")} onClose={() => setBulk(false)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={L("နံပါတ် မှ", "From")}><Input type="number" inputMode="numeric" value={bFrom} onChange={e => setBFrom(e.target.value)} /></Field>
        <Field label={L("နံပါတ် ထိ", "To")}><Input type="number" inputMode="numeric" value={bTo} onChange={e => setBTo(e.target.value)} /></Field>
        <Field label={L("အမျိုးအစား *", "Room type *")}><Select value={bType} onChange={setBType} options={s.roomTypes.map(t => ({ value: t.id, label: t.name }))} placeholder={L("ရွေးပါ", "Choose")} /></Field>
        <Field label={L("အထပ်", "Floor")}><Input value={bFloor} onChange={e => setBFloor(e.target.value)} /></Field>
      </div>{err && <p className="mt-3 text-sm font-medium text-rose-500">{err}</p>}
      <Btn className="mt-4 w-full" onClick={doBulk}>{L("ထည့်ရန်", "Add rooms")}</Btn></Sheet>}
    {del && <Confirm title={L("ဖျက်မှာ သေချာလား", "Delete?")}
      body={del.kind === "type" ? L(`"${del.label}" အမျိုးအစားကို ဖျက်ပါမယ်။`, `Delete type "${del.label}"?`) : L(`အခန်း ${del.label} ကို ဖျက်ပါမယ်။`, `Delete room ${del.label}?`)}
      confirmLabel={L("ဖျက်ရန်", "Delete")} onClose={() => setDel(null)}
      onConfirm={() => { set(p => del.kind === "type" ? { ...p, roomTypes: p.roomTypes.filter(t => t.id !== del.id) } : { ...p, rooms: p.rooms.filter(r => r.id !== del.id) }); toast(L("ဖျက်ပြီးပြီ", "Deleted")); }} />}
  </div>;
}
