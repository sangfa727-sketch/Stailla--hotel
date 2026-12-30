"use client";
import Link from "next/link";
import { Chip, Empty, Metric, PageHead, useL } from "@/components/kit";
import { fmt, todayISO, useStore } from "@/lib/store";
export default function DashboardPage() {
  const L = useL(); const { s } = useStore(); const today = todayISO(); const cur = s.settings.currency;
  const arrivals = s.reservations.filter(r => r.status === "confirmed" && r.checkIn === today);
  const departures = s.stays.filter(st => !st.checkedOutAt && st.checkOut === today);
  const inHouse = s.stays.filter(st => !st.checkedOutAt);
  const vacant = s.rooms.filter(r => r.status === "vacant").length;
  const occ = s.rooms.length ? (inHouse.length / s.rooms.length) * 100 : 0;
  const revenueToday = s.payments.filter(p => p.at.slice(0, 10) === today).reduce((a, p) => a + p.amount, 0);
  const gn = (id: string) => s.guests.find(g => g.id === id)?.name || "—";
  const rn = (id: string) => s.rooms.find(r => r.id === id)?.number || "—";
  const quick = [
    ["/rooms", L("အခန်း ထည့်/ပြင်", "Rooms")], ["/reservations", L("Booking အသစ်", "New booking")],
    ["/front-desk", "Walk-in Check-in"], ["/billing", L("ဘေလ် / ငွေလက်ခံ", "Folio / payment")],
    ["/housekeeping", L("သန့်ရှင်းရေး", "Housekeeping")], ["/reports", L("နေ့ပိတ် Night Audit", "Night audit")],
  ] as const;
  return <div>
    <PageHead title={s.settings.name || "Dashboard"} sub={L("ဒီနေ့ အခြေအနေ — ကိုယ်ထည့်တဲ့ data ကနေ အစစ်ပြပါတယ်", "Today at a glance — from your entered data")} />
    {s.rooms.length === 0 && <div className="mb-4"><Empty title={L("စတင်ရန် အခန်းများ ထည့်ပါ", "Add rooms to get started")}
      hint={L("အခန်းအမျိုးအစား ဖန်တီးပြီး အခန်းများ ထည့်လိုက်ရင် Booking၊ Check-in၊ ဘေလ် အကုန် သုံးလို့ရပါပြီ။", "Create a room type and add rooms — then booking, check-in and billing all work.")}
      action={<Link href="/rooms" className="pressable inline-flex min-h-11 items-center rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2.5 text-sm font-semibold text-white">{L("အခန်းများ သွားရန်", "Go to rooms")}</Link>} /></div>}
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <Metric label={L("ဒီနေ့ ဝင်ရောက်မည့် Guest", "Arrivals today")} value={String(arrivals.length)} icon="bell" index={0} />
      <Metric label={L("ဒီနေ့ ထွက်ခွာမည့် Guest", "Departures today")} value={String(departures.length)} icon="guests" index={1} />
      <Metric label={L("တည်းခိုနေဆဲ", "In-house")} value={String(inHouse.length)} icon="bed" index={2} />
      <Metric label={L("အခန်းလွတ်", "Vacant rooms")} value={s.rooms.length ? `${vacant} / ${s.rooms.length}` : "—"} icon="key" index={3} />
      <Metric label="Occupancy" value={s.rooms.length ? `${occ.toFixed(0)}%` : "—"} icon="chart" index={4} />
      <Metric label={`${L("ဒီနေ့ဝင်ငွေ", "Revenue today")} ${cur}`} value={fmt(revenueToday)} icon="wallet" index={5} />
    </div>
    <section className="card rise mt-4 p-4 sm:p-5">
      <h2 className="mb-3 font-semibold leading-[1.8]">{L("အမြန်လုပ်ဆောင်ချက်", "Quick actions")}</h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {quick.map(([href, label]) =>
          <Link key={href + label} href={href} className="pressable flex min-h-12 items-center justify-center rounded-2xl bg-[var(--surface-muted)] px-3 py-2.5 text-center text-sm font-semibold leading-[1.7] hover:bg-[var(--accent-soft)]">{label}</Link>)}
      </div>
    </section>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <section className="card rise p-4 sm:p-5">
        <h2 className="mb-3 font-semibold leading-[1.8]">{L("ဒီနေ့ ဝင်ရောက်မည့်သူများ", "Arrivals today")}</h2>
        {arrivals.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("မရှိပါ", "None")}</p>
        : <div className="space-y-2">{arrivals.map(r =>
          <Link key={r.id} href="/front-desk" className="pressable flex items-center justify-between gap-2 rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 leading-[1.7]">
            <span>{gn(r.guestId)} · {L("အခန်း", "Room")} {rn(r.roomId)}</span><Chip tone="blue">Check-in</Chip></Link>)}</div>}
      </section>
      <section className="card rise p-4 sm:p-5">
        <h2 className="mb-3 font-semibold leading-[1.8]">{L("အခန်းအခြေအနေ အကျဉ်း", "Room status summary")}</h2>
        {s.rooms.length === 0 ? <p className="text-sm leading-[1.8] text-[var(--muted)]">{L("အခန်း မထည့်ရသေးပါ", "No rooms yet")}</p>
        : <div className="flex flex-wrap gap-2">
            <Chip tone="green">{L("လွတ်", "Vacant")} {vacant}</Chip>
            <Chip tone="blue">{L("တည်းခိုနေ", "Occupied")} {s.rooms.filter(r => r.status === "occupied").length}</Chip>
            <Chip tone="amber">{L("သန့်ရှင်းရန်လို", "Needs cleaning")} {s.rooms.filter(r => r.status === "dirty").length}</Chip>
            <Chip tone="rose">{L("ပြင်ဆင်နေ", "Maintenance")} {s.rooms.filter(r => r.status === "maintenance").length}</Chip>
          </div>}
      </section>
    </div>
  </div>;
}
