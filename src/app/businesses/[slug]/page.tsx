import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { CtaBand } from "@/components/Blocks";
import { Arrow, External, JsonLd, btn } from "@/components/ui";
import { BUSINESSES, INDUSTRIES, SITE } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";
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
  const industries = INDUSTRIES.filter((i) => i.rows.some((r) => r.business === b.key));
  const org = {
    "@type": "Organization",
    "@id": b.url + "#org",
    name: b.full,
    alternateName: [b.name, b.former],
    url: b.url,
    telephone: b.tel,
    email: b.email,
    parentOrganization: { "@id": SITE + "/#org" },
  };
  return (
    <>
      <JsonLd data={graph(path, `${b.name} | ECS Group`, b.short, [["Businesses", "/businesses/"], [b.name, path]], [org])} />
      <PageHeader
        crumbs={[["Businesses", "/businesses/"], [b.name, path]]}
        kicker={
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
            Part of ECS Group · formerly {b.former}
          </span>
        }
        title={b.full}
        lead={b.lede}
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

      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">What {b.name} does</h2>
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
            <p className="mt-6 text-[15px]">
              Sales: <a className="text-navy hover:underline" href={`mailto:${b.email}`}>{b.email}</a>
            </p>
          </div>
        </div>
      </section>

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
