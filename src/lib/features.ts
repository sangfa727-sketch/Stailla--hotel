// Feature flags: a module is "wired" only when its backend slice is connected
// and verified. While false, the module shows its layout + honest empty state
// and ALL its action buttons stay hidden (no fake actions).
export const features = {
  dashboard: false,
  rooms: false,
  reservations: false,
  guests: false,
  frontDesk: false,
  billing: false,
  housekeeping: false,
  reports: false,
  settings: false,
  staff: false,
  auth: false,
} as const;

export type ModuleKey = keyof typeof features;
