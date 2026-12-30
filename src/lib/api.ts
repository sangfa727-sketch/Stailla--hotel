import type {
  Folio,
  Guest,
  HousekeepingTask,
  Reservation,
  Room,
  RoomType,
  StaffUser,
} from "./types";

// API interface (foundation rough-in). Until a backend slice connects, every
// call returns the honest not-connected state — never fake/demo data.
export type ApiResult<T> =
  | { state: "not_connected" }
  | { state: "ok"; data: T }
  | { state: "error"; message: string };

const notConnected = <T,>(): Promise<ApiResult<T>> =>
  Promise.resolve({ state: "not_connected" });

export const api = {
  rooms: {
    list: () => notConnected<Room[]>(),
    listTypes: () => notConnected<RoomType[]>(),
  },
  reservations: {
    list: () => notConnected<Reservation[]>(),
  },
  guests: {
    list: () => notConnected<Guest[]>(),
  },
  billing: {
    listOpenFolios: () => notConnected<Folio[]>(),
  },
  housekeeping: {
    listTasks: () => notConnected<HousekeepingTask[]>(),
  },
  staff: {
    list: () => notConnected<StaffUser[]>(),
  },
};
