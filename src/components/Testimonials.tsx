import { TESTIMONIALS, byKey } from "@/lib/content";

// Client logos we hold for quoted clients (from the EPS Nigeria client wall).
const LOGO: Record<string, string> = {
  "Cummins West Africa, Lagos": "/assets/logos/clients/cummins.webp",
  "May and Baker Nigeria Plc, Lagos": "/assets/logos/clients/may-baker.webp",
};

const initials = (who: string) =>
  who
    .split(",")[0]
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default function Testimonials({ limit, title = "What clients say", note }: { limit?: number; title?: string; note?: string }) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  const [lead, ...rest] = items;
  const lb = byKey(lead.business);
  return (
    <section id="testimonials" className="relative isolate scroll-mt-28 overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -top-40 -right-40 -z-10 h-[520px] w-[520px] rounded-full bg-brand-red/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 -left-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#0b7fab]/25 blur-3xl" />
      <div className="container-x">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-white/55">Testimonials</p>
            <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold text-white sm:text-[44px]">{title}</h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/70">
            <span className="flex text-[#f5b301]" aria-hidden="true">★★★★★</span>
            Supermarkets, manufacturers and government
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <figure className="relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 sm:p-10 lg:col-span-5" style={{ background: `linear-gradient(150deg, ${lb.accent}, #0a1f4d 85%)` }}>
            <svg viewBox="0 0 32 32" className="absolute -top-4 -right-2 h-44 w-44 text-white/10" aria-hidden="true">
              <path fill="currentColor" d="M13 8H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h4v1a4 4 0 0 1-4 4v3a7 7 0 0 0 7-7V9a1 1 0 0 0-1-1Zm15 0h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h4v1a4 4 0 0 1-4 4v3a7 7 0 0 0 7-7V9a1 1 0 0 0-1-1Z" />
            </svg>
            <blockquote className="relative text-2xl leading-snug font-medium text-white sm:text-[28px]">“{lead.quote}”</blockquote>
            <figcaption className="relative mt-10 flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-lg font-semibold" style={{ color: lb.accent }}>{initials(lead.who)}</span>
              <span>
                <span className="block font-semibold">{lead.who}</span>
                <span className="text-sm text-white/70">Client of {lb.name}</span>
              </span>
            </figcaption>
          </figure>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {rest.map((t, k) => {
            const b = byKey(t.business);
            return (
              <figure key={t.who} className={`group flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.07] ${rest.length % 2 && k === rest.length - 1 ? "sm:col-span-2" : ""}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex text-sm text-[#f5b301]" aria-label="5 out of 5">★★★★★</span>
                  <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: b.accent }}>{b.name}</span>
                </div>
                <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-white/90">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  {LOGO[t.who] ? (
                    <span className="grid h-11 w-16 shrink-0 place-items-center rounded-lg bg-white p-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={LOGO[t.who]} alt="" loading="lazy" className="max-h-full w-auto object-contain" />
                    </span>
                  ) : (
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold" style={{ background: b.accent }}>{initials(t.who)}</span>
                  )}
                  <span className="text-sm">
                    <span className="block font-semibold text-white">{t.who}</span>
                    <span className="text-white/60">Client of {b.name}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
          </div>
        </div>
        {note && <p className="mt-10 text-sm text-white/50">{note}</p>}
      </div>
    </section>
  );
}
