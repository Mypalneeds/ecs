import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Img from "@/components/Img";
import { CtaBand } from "@/components/Blocks";
import { Arrow, BizTag, JsonLd } from "@/components/ui";
import { INDUSTRIES } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Solutions by Industry | ECS Group Nigeria";
const D = "How ECS Group's four businesses work together for supermarkets, bakeries and QSRs, warehouses and manufacturers, and FMCG brands in Nigeria.";
export const metadata = pageMeta("/industries/", T, D);

export default function Industries() {
  return (
    <>
      <JsonLd data={graph("/industries/", T, D, [["Industries", "/industries/"]])} />
      <PageHeader
        crumbs={[["Industries", "/industries/"]]}
        title="Solutions by industry"
        lead="Start with your industry. Each page shows which ECS businesses cover which part of your project, with direct links to the products."
      />
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {INDUSTRIES.map((i) => (
            <Link key={i.key} href={`/industries/${i.key}/`} className="group overflow-hidden rounded-xl border border-line bg-white transition-colors hover:border-ink/30">
              <Img name={i.image} alt={i.name} ratio="aspect-[16/9]" />
              <div className="p-7">
                <h2 className="text-2xl font-semibold">{i.name}</h2>
                <p className="mt-3 leading-relaxed">{i.intro}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {i.rows.map((r) => (
                    <BizTag key={r.business} k={r.business} />
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-navy">
                  See the solution <Arrow className="transition-transform group-hover:translate-x-0.5" />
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
