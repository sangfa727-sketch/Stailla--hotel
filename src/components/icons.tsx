import type { SVGProps } from "react";

/* Clean inline SVG line icons — one stroke system, no icon library. */
export type IconName =
  | "dashboard"
  | "bed"
  | "calendar"
  | "bell"
  | "guests"
  | "receipt"
  | "sparkle"
  | "chart"
  | "settings"
  | "staff"
  | "login"
  | "sun"
  | "moon"
  | "globe"
  | "chevronLeft"
  | "chevronRight"
  | "more"
  | "search"
  | "key"
  | "wallet"
  | "check"
  | "clock"
  | "door";

const PATHS: Record<IconName, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="4.5" rx="2" />
      <rect x="13.5" y="11" width="7" height="9.5" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
      <path d="M3 18h18" />
      <path d="M3 21v-3M21 21v-3" />
      <path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
      <circle cx="8" cy="12.5" r="0.5" fill="currentColor" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <circle cx="8" cy="13.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="13.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="16" cy="13.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="8" cy="17" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  bell: (
    <>
      <path d="M4 17.5h16" />
      <path d="M5.5 17.5a6.5 6.5 0 0 1 13 0" />
      <path d="M12 11V9.5" />
      <circle cx="12" cy="8" r="1.3" />
      <path d="M3 20.5h18" />
    </>
  ),
  guests: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.5.8 2.4 2.3 2.7 4.7" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5h12V21l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5l1.7 4.8 4.8 1.7-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v15.5h16.5" />
      <path d="M8 16v-5M12 16V8M16 16v-3" />
      <path d="M7.5 9.5l3.5-2.5 3 2 3.5-3" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9L18 18M18 6l-2.1 2.1M8.1 15.9L6 18" />
    </>
  ),
  staff: (
    <>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 20.5c.7-3.6 3.4-5.5 7-5.5s6.3 1.9 7 5.5" />
      <path d="M9.5 15.8L12 18l2.5-2.2" />
    </>
  ),
  login: (
    <>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M10.5 8L14.5 12l-4 4M14.5 12H4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="3.6" />
      <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
    </>
  ),
  moon: <path d="M20 14.5A8.2 8.2 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z" />
    </>
  ),
  chevronLeft: <path d="M14.5 5.5L8 12l6.5 6.5" />,
  chevronRight: <path d="M9.5 5.5L16 12l-6.5 6.5" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.15" fill="currentColor" stroke="none" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M15.8 15.8L20.5 20.5" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15.5" r="4.5" />
      <path d="M11.3 12.2L20 3.5M16.5 7l3 3M13.8 9.7l2.2 2.2" />
    </>
  ),
  wallet: (
    <>
      <rect x="3.5" y="6" width="17" height="13" rx="2.5" />
      <path d="M3.5 10h17" />
      <circle cx="16.8" cy="14.8" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5L19.5 7" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  door: (
    <>
      <path d="M5 21V5.5A1.5 1.5 0 0 1 6.5 4h8A1.5 1.5 0 0 1 16 5.5V21" />
      <path d="M3.5 21h17" />
      <circle cx="13.2" cy="12.5" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
};

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.7,
  ...props
}: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}

/* Hotel arch motif for empty states — line art, no fake imagery. */
export function ArchMotif({ size = 84 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden
      focusable="false"
    >
      <path d="M20 84V44a28 28 0 0 1 56 0v40" opacity="0.45" />
      <path d="M30 84V46a18 18 0 0 1 36 0v38" opacity="0.75" />
      <path d="M12 84h72" />
      <circle cx="48" cy="34" r="4" />
      <path d="M48 38v10M44 52h8" />
      <circle cx="60" cy="62" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
