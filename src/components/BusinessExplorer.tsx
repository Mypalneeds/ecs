"use client";
import Link from "next/link";
import { useState } from "react";

export interface ExplorerItem {
  key: string;
  name: string;
  former: string;
  since: string;
  url: string;
  domain: string;
  accent: string;
  ink: string;
  image: string;
  tagline: string;
  lede: string;
  stats: { value: string; label: string }[];
  services: { title: string; text: string; href: string }[];
  partners?: string[];
}

const Ext = () => (
  <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6 3H3v10h10v-3M9 3h4v4m0-4L7 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function BusinessExplorer({ items }: { items: ExplorerItem[] }) {
  const [i, setI] = useState(0);
  const b = items[i];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,18,32,0.25)]">
      <div role="tablist" aria-label="ECS Group businesses" className="grid grid-cols-2 border-b border-line md:grid-cols-4">
        {items.map((it, k) => (
          <button
            key={it.key}
            type="button"
            role="tab"
            id={`biz-tab-${it.key}`}
            aria-selected={k === i}
            aria-controls="biz-panel"
            onClick={() => setI(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setI((k + 1) % items.length);
              if (e.key === "ArrowLeft") setI((k - 1 + items.length) % items.length);
            }}
            className={`relative flex flex-col items-start gap-1 border-line px-5 py-5 text-left transition-colors odd:border-r md:border-r md:last:border-r-0 ${
              k === i ? "bg-white" : "bg-paper hover:bg-white"
            } ${k < 2 ? "border-b md:border-b-0" : ""}`}
          >
            <span className="absolute inset-x-0 top-0 h-[3px] transition-opacity" style={{ background: it.accent, opacity: k === i ? 1 : 0 }} />
            <span className={`text-[17px] font-semibold ${k === i ? "text-ink" : "text-body"}`}>{it.name}</span>
            <span className="text-[13px] text-muted">formerly {it.former}</span>
          </button>
        ))}
      </div>

      <div id="biz-panel" role="tabpanel" aria-labelledby={`biz-tab-${b.key}`} key={b.key} className="grid animate-[fade_400ms_ease-out] lg:grid-cols-12">
        <div className="relative min-h-[280px] lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/assets/img/business-${b.image}-hero-960x540.webp`} alt="" width={960} height={540} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            <p className="text-sm text-white/70">Since {b.since} · {b.domain}</p>
            <p className="mt-2 text-2xl leading-snug font-semibold">{b.tagline}</p>
          </div>
        </div>
        <div className="p-7 sm:p-10 lg:col-span-7">
          <p className="text-[17px] leading-relaxed">{b.lede}</p>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            {b.stats.map((s) => (
              <div key={s.label} className="bg-white p-4">
                <dd className="text-2xl font-semibold tracking-tight tabular-nums" style={{ color: b.accent }}>{s.value}</dd>
                <dt className="mt-1 text-[13px] leading-snug text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {b.services.map((s) => (
              <li key={s.href} className="border-b border-line">
                <a href={s.href} className="group flex items-start justify-between gap-3 py-3.5">
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-navy">{s.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{s.text}</span>
                  </span>
                  <span className="mt-1 text-muted"><Ext /></span>
                </a>
              </li>
            ))}
          </ul>
          {b.partners && b.partners.length > 0 && (
            <p className="mt-6 text-sm text-muted">
              <span className="font-medium text-ink">Brands and partners: </span>
              {b.partners.join(" · ")}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={b.url} className="btn text-white" style={{ background: b.ink }}>
              Visit {b.domain} <Ext />
            </a>
            <Link href={`/businesses/${b.key}/`} className="btn border border-line bg-white text-ink hover:border-ink">
              {b.name} in ECS Group
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
