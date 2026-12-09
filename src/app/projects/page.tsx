import PageHeader from "@/components/PageHeader";
import Img, { hasImage } from "@/components/Img";
import { CtaBand } from "@/components/Blocks";
import Testimonials from "@/components/Testimonials";
import { JsonLd } from "@/components/ui";
import { byKey, type BusinessKey } from "@/lib/content";
import { Arrow, External } from "@/components/ui";
import { graph, pageMeta } from "@/lib/seo";
import { CASES, CLIENT_LOGOS, logoFor } from "@/lib/assets";

const T = "Projects and Clients | ECS Group Nigeria";
const D = "Supermarket fit-outs, warehouse racking projects, packaging and promotions delivered by ECS Group businesses for clients across Nigeria and West Africa.";
export const metadata = pageMeta("/projects/", T, D);

const GROUPS: { id: string; title: string; k: BusinessKey; image?: string; items: string[] }[] = [
  { id: "retail", title: "Retail, kitchen and bakery fit-outs", k: "fers", image: "projects-retail", items: ["Hartleys Supermarket, Lagos", "Market Square Supermarket, Lagos", "Jendol Supermarket, Lagos", "Justrite Superstore", "Blenco Supermarket", "Shoprite", "Kilimanjaro", "Chicken Republic"] },
  { id: "warehousing", title: "Warehouse racking and storage", k: "eps-nigeria", image: "projects-warehouse", items: ["Dangote", "Nestlé", "Nigerian Breweries", "Cummins West Africa, Lagos", "May and Baker Nigeria Plc, Lagos", "SKG Pharma, Lagos", "Emzor", "DAG Industries (Bajaj), Lagos"] },
  { id: "packaging", title: "Food packaging", k: "foodpack-solutions", image: "foodpack-g1", items: ["Kellogg Tolaram Nigeria", "Nestlé", "KFC", "Cold Stone Creamery", "Pinkberry"] },
  { id: "promotions", title: "Promotions and branding", k: "creative-branding-solutions", image: "work-pos", items: ["Nestlé", "Unilever", "Cadbury", "Diageo", "Procter & Gamble", "Promasidor", "Pepsi"] },
];

export default function Projects() {
  return (
    <>
      <JsonLd data={graph("/projects/", T, D, [["Projects", "/projects/"]])} />
      <PageHeader
        crumbs={[["Projects", "/projects/"]]}
        title="Projects and clients"
        image="work-mezzanine"
        imageAlt="Mezzanine and multi-tier racking installed by EPS Nigeria"
        lead="ECS Group businesses have furnished over fifty retail stores and eateries, completed more than 500 warehouse projects in all 36 states, and supplied packaging and promotions to leading FMCG brands."
      />
      <section className="section border-b border-line bg-paper">
        <div className="container-x">
          <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[36px]">Featured installations</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CASES.map((c) => {
              const b = byKey(c.business);
              return (
                <article key={c.image} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <Img name={c.image} alt={`${c.client}: ${c.work}`} ratio="aspect-[16/9]" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="p-6">
                    <p className="flex items-center gap-2 text-sm text-muted">
                      <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                      {b.name} · {c.place}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{c.client}</h3>
                    <p className="mt-2 leading-relaxed">{c.work}</p>
                    <p className="mt-4 text-sm text-muted">{c.date}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <h2 className="mt-20 text-xl font-semibold">Clients of EPS Nigeria include</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {CLIENT_LOGOS.map((c) => (
              <li key={c.name} className="grid h-24 place-items-center rounded-xl border border-line bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={c.name} width={500} height={281} loading="lazy" className="max-h-full w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow text-brand-red">By business</p>
            <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold sm:text-[44px]">Who we have worked for</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {GROUPS.map((g) => {
              const b = byKey(g.k);
              const img = g.image && hasImage(g.image);
              return (
                <article key={g.id} id={g.id} className="group flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_48px_-32px_rgba(11,18,32,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_36px_64px_-32px_rgba(11,18,32,0.45)]">
                  <div className="relative isolate h-56 overflow-hidden">
                    {img && <Img name={g.image!} alt={g.title} ratio="" sizes="(max-width: 768px) 100vw, 50vw" className="!absolute inset-0 -z-20 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: b.accent }}>{b.name}</span>
                    <h3 className="absolute inset-x-6 bottom-5 text-2xl font-semibold text-white">{g.title}</h3>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {g.items.map((x) => {
                        const src = logoFor(x);
                        return (
                          <li key={x} title={x} className="grid h-20 place-items-center rounded-xl border bg-white p-2 text-center" style={{ borderColor: `${b.accent}40` }}>
                            {src ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={src} alt={x} loading="lazy" className="max-h-14 max-w-full object-contain" />
                            ) : (
                              <span className="text-[13px] leading-tight font-bold text-ink">{x.split(",")[0].replace(/ \(.*\)/, "")}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-5 pt-6 text-[15px] font-medium">
                      <a href={`/businesses/${b.key}/`} className="inline-flex items-center gap-1.5 text-navy">{b.name} in ECS Group <Arrow /></a>
                      <a href={b.url} className="inline-flex items-center gap-1.5 text-muted hover:text-navy">{b.domain} <External /></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <Testimonials note="Quotes were given when the businesses traded as ECS Retail, ECS Warehousing and ECS Foodpack." />
      <CtaBand />
    </>
  );
}
