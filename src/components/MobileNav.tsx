"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { BUSINESSES, COMPANY } from "@/lib/content";

const ITEMS = [
  { label: "About ECS", href: "/about/" },
  { label: "All businesses", href: "/businesses/" },
  { label: "Industries", href: "/industries/" },
  { label: "Projects and clients", href: "/projects/" },
  { label: "Standards", href: "/certifications/" },
  { label: "CSR", href: "/csr/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact us", href: "/contact/" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-paper"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
      </button>
      {open &&
        createPortal(
        <nav id="mobile-nav" aria-label="Main" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }} className="fixed inset-x-0 top-[72px] bottom-0 z-[45] lg:hidden overflow-y-auto border-t border-line bg-white md:top-[108px]">
          <div className="container-x py-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Our businesses</p>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {BUSINESSES.map((b) => (
                <li key={b.key}>
                  <Link href={`/businesses/${b.key}/`} className="block overflow-hidden rounded-xl border border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/assets/img/business-${b.image}-card-600x450.webp`} alt="" width={600} height={450} className="aspect-[16/10] w-full object-cover" />
                    <span className="flex items-center gap-2 border-t-2 p-3 text-[15px] font-semibold text-ink" style={{ borderColor: b.accent }}>
                      {b.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ul className="container-x divide-y divide-line border-t border-line">
            {ITEMS.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="flex h-14 items-center text-lg font-medium text-ink">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x space-y-3 pt-4 pb-10">
            <Link href="/contact/" className="btn w-full bg-brand-red text-white">
              Start a project
            </Link>
            <a href={`tel:${COMPANY.tel}`} className="btn w-full border border-line text-ink">
              Call {COMPANY.phone}
            </a>
          </div>
        </nav>,
          document.body,
        )}
    </div>
  );
}
