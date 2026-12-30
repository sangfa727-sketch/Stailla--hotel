"use client";
// Session-only in-memory store. NO database yet (user decision pending:
// offline IndexedDB vs online). Starts EMPTY — no seed/demo data ever.
// Interface is shaped so an IndexedDB/API layer can replace `set` later
// without UI rewrites. Export/import JSON is the only persistence.
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Role = "owner" | "manager" | "front_desk" | "housekeeping";
export type RoomStatus = "vacant" | "occupied" | "dirty" | "maintenance";
export type HkStatus = "clean" | "dirty" | "inspected";
export type ResStatus = "confirmed" | "checked_in" | "checked_out" | "cancelled" | "no_show";
export type PayMethod = "cash" | "mobile" | "card" | "bank";

export interface Settings { name: string; address: string; phone: string; currency: string; taxPct: number; servicePct: number; checkInTime: string; checkOutTime: string; }
export interface RoomType { id: string; name: string; price: number; capacity: number; beds: string; breakfast: boolean; extraBedPrice: number; }
export interface Room { id: string; number: string; roomTypeId: string; floor: string; status: RoomStatus; hk: HkStatus; assignedTo: string; note: string; }
export interface Guest { id: string; name: string; phone: string; idDoc: string; address: string; nationality: string; notes: string; }
export interface Reservation { id: string; guestId: string; roomId: string; checkIn: string; checkOut: string; guests: number; rate: number; deposit: number; status: ResStatus; note: string; createdAt: string; }
export interface Stay { id: string; reservationId: string; roomId: string; guestId: string; checkIn: string; checkOut: string; rate: number; discount: number; checkedInAt: string; checkedOutAt: string; note: string; }
export interface FolioItem { id: string; stayId: string; label: string; qty: number; amount: number; at: string; }
export interface Payment { id: string; stayId: string; amount: number; method: PayMethod; kind: "deposit" | "payment" | "refund"; at: string; note: string; }
export interface Maintenance { id: string; roomId: string; issue: string; priority: "low" | "medium" | "high"; status: "open" | "in_progress" | "done"; at: string; }
export interface Staff { id: string; name: string; role: Role; pin: string; phone: string; }
export interface Shift { id: string; staffName: string; openedAt: string; closedAt: string; openingCash: number; closingCash: number | null; handover: string; }
export interface Audit { id: string; date: string; arrivals: number; departures: number; inHouse: number; revenue: number; cash: number; note: string; at: string; }

export interface State {
  settings: Settings; roomTypes: RoomType[]; rooms: Room[]; guests: Guest[];
  reservations: Reservation[]; stays: Stay[]; folioItems: FolioItem[]; payments: Payment[];
  maintenance: Maintenance[]; staff: Staff[]; shifts: Shift[]; audits: Audit[];
  currentStaffId: string;
}
export const emptyState: State = {
  settings: { name: "", address: "", phone: "", currency: "MMK", taxPct: 0, servicePct: 0, checkInTime: "14:00", checkOutTime: "12:00" },
  roomTypes: [], rooms: [], guests: [], reservations: [], stays: [], folioItems: [],
  payments: [], maintenance: [], staff: [], shifts: [], audits: [], currentStaffId: "",
};

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
export const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const addDays = (iso: string, n: number) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const nights = (a: string, b: string) => Math.max(0, Math.round((new Date(b + "T12:00:00").getTime() - new Date(a + "T12:00:00").getTime()) / 86400000));
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
export const overlaps = (a1: string, a2: string, b1: string, b2: string) => a1 < b2 && b1 < a2;

/** Room free for [checkIn,checkOut)? Checks confirmed/checked-in reservations + active stays. */
export function roomAvailable(s: State, roomId: string, checkIn: string, checkOut: string, exceptResId = ""): boolean {
  const resClash = s.reservations.some(r => r.roomId === roomId && r.id !== exceptResId &&
    (r.status === "confirmed" || r.status === "checked_in") && overlaps(checkIn, checkOut, r.checkIn, r.checkOut));
  const stayClash = s.stays.some(st => st.roomId === roomId && !st.checkedOutAt && overlaps(checkIn, checkOut, st.checkIn, st.checkOut));
  return !resClash && !stayClash;
}

export interface FolioCalc { roomTotal: number; extras: number; subtotal: number; discount: number; service: number; tax: number; total: number; paid: number; balance: number; nightCount: number; }
export function folioCalc(s: State, stay: Stay): FolioCalc {
  const nightCount = Math.max(1, nights(stay.checkIn, stay.checkOut));
  const roomTotal = nightCount * stay.rate;
  const extras = s.folioItems.filter(i => i.stayId === stay.id).reduce((a, i) => a + i.qty * i.amount, 0);
  const subtotal = roomTotal + extras;
  const discount = Math.min(stay.discount || 0, subtotal);
  const afterDisc = subtotal - discount;
  const service = afterDisc * (s.settings.servicePct / 100);
  const tax = (afterDisc + service) * (s.settings.taxPct / 100);
  const total = afterDisc + service + tax;
  const paid = s.payments.filter(p => p.stayId === stay.id).reduce((a, p) => a + p.amount, 0);
  return { roomTotal, extras, subtotal, discount, service, tax, total, paid, balance: total - paid, nightCount };
}

interface Ctx { s: State; set: (fn: (p: State) => State) => void; replace: (n: State) => void; toast: (msg: string) => void; toasts: { id: string; msg: string }[]; }
const StoreCtx = createContext<Ctx | null>(null);
export function useStore(): Ctx { const c = useContext(StoreCtx); if (!c) throw new Error("useStore outside provider"); return c; }

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(emptyState);
  const [toasts, setToasts] = useState<{ id: string; msg: string }[]>([]);
  const set = useCallback((fn: (p: State) => State) => setS(fn), []);
  const replace = useCallback((n: State) => setS({ ...emptyState, ...n, settings: { ...emptyState.settings, ...(n.settings || {}) } }), []);
  const toast = useCallback((msg: string) => {
    const id = uid(); setToasts(t => [...t.slice(-3), { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200);
  }, []);
  const value = useMemo(() => ({ s, set, replace, toast, toasts }), [s, set, replace, toast, toasts]);
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
