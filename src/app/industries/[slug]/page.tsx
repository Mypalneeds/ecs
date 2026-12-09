import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { CtaBand } from "@/components/Blocks";
import { Arrow, External, JsonLd } from "@/components/ui";
import { INDUSTRIES, byKey } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";
import Img from "@/components/Img";
import { BIZ_LOGO } from "@/lib/assets";

// A photo for each business's part in each industry.
const PICS: Record<string, Record<string, string>> = {
  "supermarkets-retail": { fers: "fers-g1", "eps-nigeria": "eps-g1", "foodpack-solutions": "foodpack-g4", "creative-branding-solutions": "work-pos" },
  "bakeries-qsr": { fers: "fers-g3", "foodpack-solutions": "foodpack-g2", "creative-branding-solutions": "cbs-g2", "eps-nigeria": "eps-g6" },
  "warehouses-manufacturing": { "eps-nigeria": "eps-g4", fers: "fers-g4", "creative-branding-solutions": "cbs-g1", "foodpack-solutions": "foodpack-g1" },
  "fmcg-brands": { "creative-branding-solutions": "cbs-g3", "foodpack-solutions": "foodpack-g5", "eps-nigeria": "eps-g2", fers: "fers-g6" },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.key }));
}
const get = (s: string) => INDUSTRIES.find((i) => i.key === s);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const i = get((await params).slug)!;
  return pageMeta(
    `/industries/${i.key}/`,
    `${i.name}: Equipment, Storage, Packaging and Branding | ECS Group`,
    `ECS Group solutions for ${i.name.toLowerCase()} in Nigeria: ${i.rows[0].text.toLowerCase()}; ${i.rows[1].text.toLowerCase()}.`,
  );
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = get((await params).slug);
  if (!i) notFound();
  const path = `/industries/${i.key}/`;
  return (
    <>
      <JsonLd data={graph(path, i.name, i.intro, [["Industries", "/industries/"], [i.name, path]])} />
      <PageHeader crumbs={[["Industries", "/industries/"], [i.name, path]]} title={`Solutions for ${i.name.toLowerCase()}`} lead={i.intro} image={i.image} imageAlt={i.name} />
      <section className="section">
        <div className="container-x">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow text-brand-red">One group, one plan</p>
            <h2 className="mt-3 text-[32px] leading-[1.1] font-semibold sm:text-[40px]">What each ECS business covers</h2>
          </div>
          <ol className="grid gap-6 md:grid-cols-2">
            {i.rows.map((r, n) => {
              const b = byKey(r.business);
              const logo = BIZ_LOGO[b.key];
              const pic = PICS[i.key]?.[b.key];
              return (
                <li key={r.business} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_48px_-32px_rgba(11,18,32,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_36px_64px_-32px_rgba(11,18,32,0.45)]">
                  <div className="relative">
                    {pic && <Img name={pic} alt={r.text} ratio="aspect-[16/10]" accent={b.accent} sizes="(max-width: 768px) 100vw, 50vw" className="[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-bold text-ink tabular-nums shadow">{n + 1}</span>
                    <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 py-1 pr-3 pl-1 text-sm font-semibold text-ink">
                      {logo ? (
                        <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: logo.onDark ? b.accent : "#fff" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={logo.src} alt="" className="h-6 w-6 object-contain" />
                        </span>
                      ) : (
                        <span className="ml-2 h-2.5 w-2.5 rounded-full" style={{ background: b.accent }} />
                      )}
                      {b.name}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t-[3px] p-6" style={{ borderColor: b.accent }}>
                    <p className="text-lg leading-relaxed text-ink">{r.text}</p>
                    <p className="mt-1 text-sm text-muted">formerly {b.former}</p>
                    <div className="mt-auto flex flex-wrap gap-5 pt-6 text-[15px] font-medium">
                      <a href={r.href} className="inline-flex items-center gap-1.5 text-navy">View on {b.domain} <External /></a>
                      <Link href={`/businesses/${b.key}/`} className="inline-flex items-center gap-1.5 text-muted hover:text-navy">About {b.name} <Arrow /></Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Other industries</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {INDUSTRIES.filter((o) => o.key !== i.key).map((o) => (
              <Link key={o.key} href={`/industries/${o.key}/`} className="group relative isolate flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white">
                <Img name={o.image} alt="" ratio="" sizes="(max-width: 640px) 100vw, 33vw" className="!absolute inset-0 -z-20 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
                <span className="text-xl font-semibold">{o.name}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/80">See the solution <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
