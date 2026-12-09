"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Hover/focus menu that closes when a link inside it is clicked, on Escape and on navigation. */
export default function Dropdown({ className, children }: { className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const close = () => {
    setOpen(false);
    if (ref.current?.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
  };
  return (
    <div
      ref={ref}
      data-open={open}
      className={`group ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close();
      }}
    >
      {children}
    </div>
  );
}
