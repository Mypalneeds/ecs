import PageHeader from "@/components/PageHeader";
import Img, { hasImage } from "@/components/Img";
import { CtaBand } from "@/components/Blocks";
import { JsonLd } from "@/components/ui";
import { TESTIMONIALS, byKey, type BusinessKey } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Projects and Clients | ECS Group Nigeria";
const D = "Supermarket fit-outs, warehouse racking projects, packaging and promotions delivered by ECS Group businesses for clients across Nigeria and West Africa.";
export const metadata = pageMeta("/projects/", T, D);

const GROUPS: { id: string; title: string; k: BusinessKey; image?: string; items: string[] }[] = [
  { id: "retail", title: "Retail, kitchen and bakery fit-outs", k: "fers", image: "projects-retail", items: ["Hartleys Supermarket, Lagos", "Market Square Supermarket, Lagos", "Ponitec Supermarket", "Blenco Supermarket", "Jendol Supermarket, Lagos", "Winnie Supermarket, Lagos", "Spices Bakery, Delta", "Abbys Bakery, Abuja"] },
  { id: "warehousing", title: "Warehouse racking and storage", k: "eps-nigeria", image: "projects-warehouse", items: ["DAG Industries (Bajaj), Lagos", "CFAO Group, Côte d'Ivoire and Cameroon", "May and Baker Nigeria Plc, Lagos", "SKG Pharma, Lagos", "Cummins West Africa, Lagos"] },
  { id: "packaging", title: "Food packaging", k: "foodpack-solutions", items: ["Kellogg Tolaram Nigeria", "Nestlé", "KFC", "Cold Stone Creamery", "Pinkberry"] },
  { id: "promotions", title: "Promotions and branding", k: "creative-branding-solutions", items: ["Nestlé", "Unilever", "Cadbury", "Diageo", "Procter & Gamble", "Promasidor", "Pepsi (Lagos City Marathon promotions)"] },
];

export default function Projects() {
  return (
    <>
      <JsonLd data={graph("/projects/", T, D, [["Projects", "/projects/"]])} />
      <PageHeader
        crumbs={[["Projects", "/projects/"]]}
        title="Projects and clients"
        lead="ECS Group businesses have furnished over fifty retail stores and eateries, completed more than 500 warehouse projects in all 36 states, and supplied packaging and promotions to leading FMCG brands."
      />
      <section className="section">
        <div className="container-x space-y-16">
          {GROUPS.map((g) => {
            const b = byKey(g.k);
            const img = g.image && hasImage(g.image);
            return (
              <div key={g.id} id={g.id} className="grid scroll-mt-24 gap-10 border-t border-line pt-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                    {b.name}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold">{g.title}</h2>
                  <a href={b.url} className="mt-4 inline-block text-[15px] font-medium text-navy hover:underline">More on {b.domain}</a>
                </div>
                <ul className={`grid gap-x-8 sm:grid-cols-2 ${img ? "lg:col-span-4" : "lg:col-span-8"}`}>
                  {g.items.map((x) => (
                    <li key={x} className="border-b border-line py-3 text-[17px] text-ink">{x}</li>
                  ))}
                </ul>
                {img && <Img name={g.image!} alt={g.title} ratio="aspect-square" className="rounded-xl lg:col-span-4" />}
              </div>
            );
          })}
        </div>
      </section>
      <section id="testimonials" className="section scroll-mt-24 border-y border-line bg-paper">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">What clients say</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.who}>
                <blockquote className="text-[17px] leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-medium text-ink">{t.who}</span>
                  <span className="block text-muted">Client of {byKey(t.business).name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-12 text-sm text-muted">Quotes were given when the businesses traded as ECS Retail, ECS Warehousing and ECS Foodpack.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
