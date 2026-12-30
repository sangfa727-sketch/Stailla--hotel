// Complete frontend shell: every module's features/functions work for real
// on user-entered data in the session store. Database NOT connected yet
// (offline vs online undecided) — reload loses data; JSON backup in Settings.
export const features = {
  dashboard: true,
  rooms: true,
  reservations: true,
  guests: true,
  frontDesk: true,
  billing: true,
  housekeeping: true,
  reports: true,
  settings: true,
  staff: true,
  auth: true,
} as const;

export type ModuleKey = keyof typeof features;
