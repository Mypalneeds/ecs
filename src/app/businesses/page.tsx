import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Img from "@/components/Img";
import { CtaBand } from "@/components/Blocks";
import { Arrow, JsonLd } from "@/components/ui";
import { BUSINESSES } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Our Businesses | FERS, EPS Nigeria, Foodpack Solutions, CBS | ECS Group";
const D = "The four businesses of ECS Group: FERS (formerly ECS Retail), EPS Nigeria (formerly ECS Warehousing), Foodpack Solutions (formerly ECS Foodpack) and CBS (formerly ECS Promo).";
export const metadata = pageMeta("/businesses/", T, D);

export default function Businesses() {
  return (
    <>
      <JsonLd data={graph("/businesses/", T, D, [["Businesses", "/businesses/"]])} />
      <PageHeader
        crumbs={[["Businesses", "/businesses/"]]}
        title="Our businesses"
        lead="ECS Group runs four specialist businesses. Pick the one that matches your project, or contact the group and we will route you."
      />
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {BUSINESSES.map((b) => (
            <Link key={b.key} href={`/businesses/${b.key}/`} className="group overflow-hidden rounded-xl border border-line bg-white transition-colors hover:border-ink/30">
              <Img name={`business-${b.image}-card`} alt={b.short} accent={b.accent} ratio="aspect-[16/9]" />
              <div className="p-7">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                  Formerly {b.former}
                </p>
                <h2 className="mt-3 text-2xl font-semibold">{b.name}</h2>
                <p className="mt-3 leading-relaxed">{b.lede}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-navy">
                  About {b.name} <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
