import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { CtaBand, FaqList } from "@/components/Blocks";
import { Arrow, External, JsonLd, btn } from "@/components/ui";
import { BUSINESSES, INDUSTRIES, SITE } from "@/lib/content";
import { faqLd, graph, pageMeta } from "@/lib/seo";
import { DETAIL } from "@/lib/group";
import { BIZ_LOGO, BUSINESS_CLIENTS, GALLERY, PARTNER_LOGOS, PORTRAIT_GALLERY } from "@/lib/assets";
import Img from "@/components/Img";
import { Icon, iconFor } from "@/components/Icons";
import ALT from "@data/alt-text.json";

export const dynamicParams = false;
export function generateStaticParams() {
  return BUSINESSES.map((b) => ({ slug: b.key }));
}

const get = (slug: string) => BUSINESSES.find((b) => b.key === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const b = get((await params).slug)!;
  return pageMeta(`/businesses/${b.key}/`, `${b.name} (formerly ${b.former}) | ECS Group`, `${b.name}, formerly ${b.former}, is part of ECS Group. ${b.short}`);
}

export default async function BusinessPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = get((await params).slug);
  if (!b) notFound();
  const path = `/businesses/${b.key}/`;
  const d = DETAIL[b.key];
  const industries = INDUSTRIES.filter((i) => i.rows.some((r) => r.business === b.key));
  const org = {
    "@type": "Organization",
    "@id": b.url + "#org",
    name: b.full,
    alternateName: [b.name, b.former],
    url: b.url,
    telephone: b.tel,
    email: b.email,
    slogan: d.tagline,
    areaServed: { "@type": "Country", name: "Nigeria" },
    sameAs: d.social.map((x) => x.href),
    parentOrganization: { "@id": SITE + "/#org" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${b.name} services`,
      itemListElement: d.services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.text, url: x.href } })),
    },
  };
  return (
    <>
      <JsonLd data={graph(path, `${b.name} | ECS Group`, b.short, [["Businesses", "/businesses/"], [b.name, path]], [org, faqLd(d.faqs)])} />
      <PageHeader
        crumbs={[["Businesses", "/businesses/"], [b.name, path]]}
        kicker={
          <span className="flex items-center gap-2">
            {BIZ_LOGO[b.key] ? (
              <span className="grid h-9 w-9 place-items-center rounded-full" style={{ background: BIZ_LOGO[b.key]!.onDark ? b.accent : "#fff" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BIZ_LOGO[b.key]!.src} alt={`${b.name} logo`} width={36} height={36} className="h-8 w-8 object-contain" />
              </span>
            ) : (
              <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
            )}
            Part of ECS Group · formerly {b.former}
          </span>
        }
        title={b.full}
        lead={`${d.tagline} ${b.lede}`}
        image={`business-${b.image}-hero`}
        imageAlt={b.short}
        accent={b.accent}
      >
        <a href={b.url} className={btn.primary}>
          Visit {b.domain} <External />
        </a>
        <a href={`tel:${b.tel.replace(/\s/g, "")}`} className={btn.outline}>
          {b.tel}
        </a>
      </PageHeader>

      <section aria-label={`${b.name} in numbers`} className="border-b border-line">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          {d.stats.map((x, k) => (
            <div key={x.label} className={`py-10 ${k % 2 ? "pl-6 md:pl-8" : "pr-6 md:pr-8"} ${k > 0 ? "md:border-l md:border-line md:pl-8" : ""}`}>
              <dd className="text-[36px] leading-none font-semibold tracking-tight tabular-nums sm:text-[44px]" style={{ color: b.accent }}>{x.value}</dd>
              <dt className="mt-3 text-[15px] text-muted">{x.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[36px]">What {b.name} does</h2>
            <p className="mt-4 text-lg leading-relaxed">Each service links to the full page on {b.domain}.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((x, k) => (
              <a key={x.href} href={x.href} className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-ink/30">
                <span className="text-sm font-semibold tabular-nums" style={{ color: b.ink }}>{String(k + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold group-hover:text-navy">{x.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed">{x.text}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted group-hover:text-navy">
                  On {b.domain} <External />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {d.process && (
        <section className="section">
          <div className="container-x">
            <h2 className="max-w-2xl text-[28px] leading-[1.15] font-semibold sm:text-[36px]">How a {b.name} project runs</h2>
            <ol className={`mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 ${d.process.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
              {d.process.map((p, k) => (
                <li key={p.title} className="border-t-2 pt-5" style={{ borderColor: k === 0 ? b.accent : "var(--color-line)" }}>
                  <span className="text-sm font-semibold tabular-nums" style={{ color: b.ink }}>Step {k + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {(d.partners || d.clients || d.standards) && (
        <section className="relative isolate overflow-hidden bg-navy-950 text-white">
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x grid gap-12 py-20 empty:hidden md:grid-cols-3">
            {d.standards && (
              <div>
                <h2 className="eyebrow text-white/55">Standards</h2>
                <ul className="mt-5 space-y-3">
                  {d.standards.map((x) => {
                    const [head, rest] = x.includes("(") ? [x.slice(0, x.indexOf("(")).trim(), x.slice(x.indexOf("(") + 1).replace(/\)$/, "")] : [x, ""];
                    return (
                      <li key={x} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: b.accent }}>
                          <Icon name={iconFor(x)} />
                        </span>
                        <span>
                          <span className="block font-semibold text-white">{head}</span>
                          {rest && <span className="mt-0.5 block text-sm leading-snug text-white/60">{rest}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {d.partners && (
              <div>
                <h2 className="eyebrow text-white/55">Brands and partners</h2>
                <ul className="mt-5 grid grid-cols-3 gap-2">
                  {d.partners.map((x) => {
                    const logo = PARTNER_LOGOS.find((p) => x.startsWith(p.name));
                    return logo ? (
                      <li key={x} className="grid h-14 place-items-center rounded-lg bg-white p-2" title={x}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={logo.src} alt={x} loading="lazy" className="max-h-10 max-w-full object-contain" />
                      </li>
                    ) : (
                      <li key={x} className="grid h-14 place-items-center rounded-lg border border-white/15 px-2 text-center text-[14px] font-semibold">{x}</li>
                    );
                  })}
                </ul>
              </div>
            )}
            {d.clients && !BUSINESS_CLIENTS[b.key] && (
              <div className="md:col-span-2">
                <h2 className="eyebrow text-white/55">{b.key === "foodpack-solutions" ? "Who buys" : "Clients include"}</h2>
                <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {d.clients.map((x) => (
                    <li key={x} className="group flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.08]">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl text-white transition-transform group-hover:-translate-y-0.5" style={{ background: b.accent }}>
                        <Icon name={iconFor(x)} className="h-7 w-7" />
                      </span>
                      <span className="text-[16px] leading-snug font-semibold text-white">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {BUSINESS_CLIENTS[b.key] && (
            <div className="container-x pb-20 [:empty+&]:pt-20">
              <h2 className="eyebrow text-white/55">Clients include</h2>
              <ul className={`mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 ${BUSINESS_CLIENTS[b.key]!.length === 7 ? "lg:grid-cols-7" : "lg:grid-cols-6"}`}>
                {BUSINESS_CLIENTS[b.key]!.map((c) => (
                  <li key={c.name} className="grid h-24 place-items-center rounded-xl bg-white p-3 transition-transform duration-300 hover:-translate-y-1" title={c.name}>
                    {c.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.src} alt={c.name} loading="lazy" className="max-h-16 max-w-full object-contain" />
                    ) : (
                      <span className="text-center text-lg leading-tight font-bold tracking-tight text-ink">{c.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">Highlights</h2>
            <ul className="mt-8 space-y-4">
              {b.points.map((p) => (
                <li key={p} className="flex gap-4 text-[17px] leading-relaxed">
                  <svg viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0" style={{ color: b.accent }} aria-hidden="true">
                    <path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">Go straight to</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {b.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="flex items-center justify-between gap-4 py-4 text-[17px] font-medium text-ink hover:text-navy">
                    {l.label} <External className="text-muted" />
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid gap-4 rounded-2xl border border-line bg-paper p-6 text-[15px] sm:grid-cols-2">
              <div>
                <dt className="text-muted">Sales</dt>
                <dd className="mt-1 font-medium text-ink"><a className="hover:text-navy" href={`mailto:${b.email}`}>{b.email}</a></dd>
              </div>
              <div>
                <dt className="text-muted">Phone</dt>
                <dd className="mt-1 font-medium text-ink"><a className="hover:text-navy" href={`tel:${b.tel.replace(/\s/g, "")}`}>{b.tel}</a></dd>
              </div>
              <div>
                <dt className="text-muted">Hours</dt>
                <dd className="mt-1 font-medium text-ink">{d.hours}</dd>
              </div>
              {d.whatsapp && (
                <div>
                  <dt className="text-muted">WhatsApp</dt>
                  <dd className="mt-1 font-medium text-ink"><a className="hover:text-navy" href={d.whatsapp}>Chat with {b.name}</a></dd>
                </div>
              )}
              <div className="sm:col-span-2">
                <dt className="text-muted">Reach</dt>
                <dd className="mt-1 font-medium text-ink">{d.reach}</dd>
              </div>
              {d.social.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-muted">Follow</dt>
                  <dd className="mt-1 flex gap-4 font-medium text-ink">
                    {d.social.map((x) => (
                      <a key={x.href} href={x.href} rel="me" className="hover:text-navy">{x.label}</a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {GALLERY[b.key] && (
        <section className="section border-t border-line">
          <div className="container-x">
            <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[36px]">{b.name} at work</h2>
            <div className={`mt-10 grid grid-cols-2 gap-4 ${PORTRAIT_GALLERY.includes(b.key) ? "lg:grid-cols-6" : "lg:grid-cols-3"}`}>
              {GALLERY[b.key]!.map((g, k) => {
                const portrait = PORTRAIT_GALLERY.includes(b.key);
                const big = !portrait && k === 0;
                return (
                <figure key={g.image} className={`group relative overflow-hidden rounded-2xl ${big ? "col-span-2 row-span-2" : ""}`}>
                  <Img name={g.image} alt={g.caption} ratio={portrait ? "aspect-[3/4]" : big ? "aspect-[4/3] h-full" : "aspect-[4/3]"} sizes="(max-width: 1024px) 50vw, 33vw" className="[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-4 pt-10 text-[15px] font-semibold text-white">{g.caption}</figcaption>
                </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {b.gallery && (
        <section className="section border-t border-line">
          <div className="container-x">
            <h2 className="text-[28px] font-semibold sm:text-[32px]">Products</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {b.gallery.map((g) => (
                <a key={g.image} href={g.href} className="group overflow-hidden rounded-xl border border-line">
                  <div className="aspect-[4/3] overflow-hidden bg-paper">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/assets/img/${g.image}.webp`}
                      alt={(ALT as Record<string, string>)[g.image] ?? g.label}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4 font-medium text-ink group-hover:text-navy">
                    {g.label} <External className="text-muted" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section border-t border-line">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[32px]">{b.name} questions</h2>
            <p className="mt-4 leading-relaxed">More answers on <a className="font-medium text-navy underline underline-offset-2" href={b.url}>{b.domain}</a>.</p>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={d.faqs} />
          </div>
        </div>
      </section>

      {d.articles && (
        <section className="section border-t border-line">
          <div className="container-x">
            <h2 className="text-[28px] font-semibold sm:text-[32px]">Guides from {b.name}</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {d.articles.map((a) => (
                <a key={a.href} href={a.href} className="group relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-2xl bg-navy-950 text-white transition-transform duration-300 hover:-translate-y-1">
                  {a.image && <Img name={a.image} alt="" ratio="" sizes="(max-width: 640px) 92vw, 25vw" className="!absolute inset-0 -z-20 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-110" />}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/45 to-transparent" />
                  <span className="m-5 self-start rounded-full px-3 py-1 text-xs font-semibold" style={{ background: b.accent }}>{a.topic ?? "Guide"}</span>
                  <div className="mt-auto p-6 pt-0">
                    <h3 className="text-lg leading-snug font-semibold text-white">{a.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white/80 group-hover:text-white">
                      Read the guide <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink"><Arrow /></span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Industries {b.name} serves</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {industries.map((i) => (
              <Link key={i.key} href={`/industries/${i.key}/`} className="group rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/30">
                <h3 className="text-lg font-semibold">{i.name}</h3>
                <p className="mt-2 leading-relaxed">{i.rows.find((r) => r.business === b.key)!.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy">
                  Full industry solution <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Also part of ECS Group</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BUSINESSES.filter((o) => o.key !== b.key).map((o) => (
              <Link key={o.key} href={`/businesses/${o.key}/`} className="group border-t-2 pt-5" style={{ borderColor: o.accent }}>
                <h3 className="text-lg font-semibold group-hover:text-navy">{o.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
