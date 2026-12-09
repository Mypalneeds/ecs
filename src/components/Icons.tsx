// Small outline icons (24px grid, stroke = currentColor).
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const PATHS: Record<string, React.ReactNode> = {
  burger: (
    <>
      <path d="M4 10a8 5 0 0 1 16 0Z" />
      <path d="M3.5 13.5h17" />
      <path d="M5 13.5l1.5 1.5 1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5" />
      <path d="M4.5 17h15a0 0 0 0 1 0 0 2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 17Z" />
      <path d="M9 7.5h.01M12 6.5h.01M15 7.5h.01" />
    </>
  ),
  coffee: (
    <>
      <path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9Z" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
      <path d="M4 21h14" />
    </>
  ),
  icecream: (
    <>
      <path d="M7 11a5 5 0 1 1 10 0" />
      <path d="M6.5 11h11L12 22Z" />
      <path d="M9 15l5-2M10.5 18l3.5-1.5" />
    </>
  ),
  stall: (
    <>
      <path d="M3 9l2-5h14l2 5" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 12v8h14v-8" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v6c0 4.4 3.2 8.2 7.5 9 4.3-.8 7.5-4.6 7.5-9V6L12 3Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.6" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
      <path d="M5 19c3-4 6-6 9-8" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  chat: <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />,
  pin: (
    <>
      <path d="M12 21s-7-7.4-7-12a7 7 0 0 1 14 0c0 4.6-7 12-7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 21V9l9-5 9 5v12" />
      <path d="M7 21v-8h10v8M7 17h10" />
    </>
  ),
};

export function Icon({ name, className = "h-6 w-6" }: { name: keyof typeof PATHS | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...P} aria-hidden="true">
      {PATHS[name] ?? PATHS.shield}
    </svg>
  );
}

/** Picks an icon for a customer type or standard from its wording. */
export function iconFor(text: string) {
  const t = text.toLowerCase();
  if (/quick-service|restaurant|burger/.test(t)) return "burger";
  if (/caf|bakery|bakeries|coffee/.test(t)) return "coffee";
  if (/ice cream/.test(t)) return "icecream";
  if (/caterer|street|vendor|market/.test(t)) return "stall";
  if (/food-grade|fda|board/.test(t)) return "leaf";
  if (/inspection|sema|certified/.test(t)) return "shield";
  if (/schäfer|schafer|rack/.test(t)) return "warehouse";
  return "shield";
}
