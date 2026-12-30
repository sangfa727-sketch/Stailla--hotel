# Stailla Hotel

Hotel management system — separate repo/backend/DB from erp2 and scmsv12,
sharing only the Stailla premium design language.

## Current state: Slice 0 (frontend shell)

The finished house shell: all 11 modules partitioned and decorated, no
furniture yet. Full spec: [docs/SPEC.md](docs/SPEC.md).

Modules: Dashboard `/`, Room Board `/rooms`, Reservations `/reservations`,
Front Desk `/front-desk`, Guests `/guests`, Billing `/billing`,
Housekeeping `/housekeeping`, Reports `/reports`, Settings `/settings`,
Staff `/staff`, Login `/login`.

## No-fake rules

- **No fake data** — no demo guests/rooms/revenue. Honest empty states;
  dashboard metrics show "—", never 0.
- **No fake button actions** — unwired actions (add room, booking, check-in,
  save, login) are hidden, not disabled-with-toast. Only real frontend
  actions are visible: navigation, theme toggle, language toggle (my/en),
  calendar month navigation.
- **No pretend database** — localStorage is used only for theme/language
  preference, never as a data store.

Foundation rough-in lives in `src/lib/`: `types.ts` (data contract),
`features.ts` (per-module wired flags, all false), `api.ts` (interface that
returns the honest not-connected state until a backend slice connects).

## Slice roadmap

| Slice | Module | Result |
|---|---|---|
| 0 | Whole shell | Layout + contract + flags (this) |
| 1 | Room Board + Settings (part) | Real rooms, status changes |
| 2 | Reservations + Guests | Bookings, DB-level double-booking prevention |
| 3 | Front Desk + Billing | Check-in/out, folio, payments |
| 4 | Housekeeping + Reports + Dashboard | Daily operation complete |
| 5+ | Online booking, invoice, shift/cash drawer, channel manager | Enhancements |

Open decisions before Slice 1: own hotel vs SaaS, nightly-only vs hourly,
online booking now or front-desk first (see docs/SPEC.md §6).

## Run locally

```bash
npm install
npm run dev     # development
npm run build   # production build
npm run start   # production server
npm run typecheck
```

Stack: Next.js (App Router, TypeScript) + Tailwind CSS. No backend or
Supabase connection yet.
