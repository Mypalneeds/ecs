import PageHeader from "@/components/PageHeader";
import { CtaBand } from "@/components/Blocks";
import { BizTag, JsonLd } from "@/components/ui";
import type { BusinessKey } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Certifications and Partners | SSI SCHÄFER, SEMA, FSSC 22000 | ECS Group";
const D = "ECS Group certifications and partners: SSI SCHÄFER partnership and SEMA rack inspection at EPS Nigeria, FSSC 22000 and food-grade materials at Foodpack Solutions.";
export const metadata = pageMeta("/certifications/", T, D);

const CERTS: [string, string, BusinessKey][] = [
  ["SSI SCHÄFER partnership", "EPS Nigeria is the exclusive Nigerian partner of SSI SCHÄFER, one of the world's leading storage and warehousing manufacturers.", "eps-nigeria"],
  ["SEMA rack inspection", "EPS Nigeria engineers carry out SEMA-certified inspections of pallet racking, with written reports and repair priorities.", "eps-nigeria"],
  ["FSSC 22000", "Foodpack Solutions runs its paper packaging production under the FSSC 22000 food safety system.", "foodpack-solutions"],
  ["Food-grade materials", "Foodpack Solutions uses board certified to FDA 21 CFR 176.170 and water-based inks certified under Swiss Ordinance SR 817.023.21.", "foodpack-solutions"],
  ["International equipment brands", "FERS supplies equipment from international manufacturers such as Bartech, Moretti Forni, Icetro and Waring, with local installation and service.", "fers"],
];

export default function Certifications() {
  return (
    <>
      <JsonLd data={graph("/certifications/", T, D, [["About", "/about/"], ["Certifications", "/certifications/"]])} />
      <PageHeader
        crumbs={[["About", "/about/"], ["Certifications", "/certifications/"]]}
        title="Certifications and partners"
        lead="Our businesses work to international standards and with global partners, so clients get the quality they would expect anywhere, installed and supported in Nigeria."
        image="certifications-hero"
        imageAlt="Quality inspection of paper cups"
      />
      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CERTS.map(([n, t, k]) => (
              <div key={n} className="flex flex-col rounded-xl border border-line p-7">
                <h2 className="text-xl font-semibold">{n}</h2>
                <p className="mt-3 flex-1 leading-relaxed">{t}</p>
                <div className="mt-6"><BizTag k={k} /></div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted">Certificate copies are available on request from each business.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
