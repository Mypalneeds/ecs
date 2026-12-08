import Link from "next/link";
import type { ReactNode } from "react";
import { byKey, type BusinessKey } from "@/lib/content";

export const btn = {
  primary: "btn bg-navy text-white hover:bg-navy-900",
  accent: "btn bg-brand-red text-white hover:bg-[#c3141c]",
  outline: "btn border border-line bg-white text-ink hover:border-ink",
  ghostLight: "btn border border-white/30 text-white hover:bg-white/10",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-4 w-4 shrink-0 ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function External({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-3.5 w-3.5 shrink-0 ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3H3v10h10v-3M9 3h4v4m0-4L7 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Smart({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (/^(https?:|mailto:|tel:)/.test(href))
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function BizTag({ k }: { k: BusinessKey }) {
  const b = byKey(k);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: b.accent }} />
      {b.name}
    </span>
  );
}

export function SectionHead({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[36px]">{title}</h2>
        {intro && <p className="mt-4 text-lg leading-relaxed">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
