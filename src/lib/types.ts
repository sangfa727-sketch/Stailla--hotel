// Data contract (foundation rough-in). These shapes are the agreement between
// frontend and the future backend. No data exists yet — Slice 0 has no backend.

export type Role = "owner" | "manager" | "front_desk" | "housekeeping";

export interface Property {
  id: string;
  name: string;
  timezone: string;
  currency: string;
}

export interface RoomType {
  id: string;
  propertyId: string;
  name: string;
  baseRate: number;
  maxGuests: number;
}

export type RoomStatus = "vacant" | "occupied" | "dirty" | "maintenance";

export interface Room {
  id: string;
  propertyId: string;
  roomTypeId: string;
  number: string;
  floor: string | null;
  status: RoomStatus;
}

export interface Guest {
  id: string;
  propertyId: string;
  fullName: string;
  phone: string | null;
  email: string | null;
  idDocument: string | null;
}

export type ReservationStatus =
  | "confirmed"
  | "checked_in"
  | "checked_out"
  | "cancelled"
  | "no_show";

export interface Reservation {
  id: string;
  propertyId: string;
  roomId: string;
  guestId: string;
  checkInDate: string; // ISO date
  checkOutDate: string; // ISO date
  status: ReservationStatus;
}

export interface Stay {
  id: string;
  propertyId: string;
  reservationId: string | null;
  roomId: string;
  guestId: string;
  checkedInAt: string; // ISO datetime
  checkedOutAt: string | null;
}

export interface Folio {
  id: string;
  propertyId: string;
  stayId: string;
  status: "open" | "settled";
}

export interface FolioItem {
  id: string;
  folioId: string;
  description: string;
  amount: number;
  createdAt: string;
}

export interface Payment {
  id: string;
  folioId: string;
  amount: number;
  method: "cash" | "bank" | "mobile_money" | "card";
  receivedAt: string;
}

export type HousekeepingStatus = "pending" | "in_progress" | "done";

export interface HousekeepingTask {
  id: string;
  propertyId: string;
  roomId: string;
  status: HousekeepingStatus;
  assignedTo: string | null;
  createdAt: string;
  completedAt: string | null;
}

export interface StaffUser {
  id: string;
  propertyId: string;
  fullName: string;
  role: Role;
}
