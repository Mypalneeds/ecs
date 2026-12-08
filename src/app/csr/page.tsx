import PageHeader from "@/components/PageHeader";
import { JsonLd } from "@/components/ui";
import { COMPANY } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "CSR and the Mulchand Emel Asnani Foundation | ECS Group";
const D = "ECS Group's Mulchand Emel Asnani Foundation supports the 1,000+ pupils of Ijora Oloye Nursery and Primary School in Lagos with monthly donations.";
export const metadata = pageMeta("/csr/", T, D);

const FACTS = [
  ["1,000+", "pupils from nursery to primary 6 at Ijora Oloye school"],
  ["Monthly", "visits, each with a new donation"],
  ["1", "computer lab donated by ECS, now being serviced for reuse"],
];

export default function Csr() {
  return (
    <>
      <JsonLd data={graph("/csr/", T, D, [["CSR", "/csr/"]])} />
      <PageHeader
        crumbs={[["CSR", "/csr/"]]}
        title="CSR and the Mulchand Emel Asnani Foundation"
        lead="In April 2022 ECS Group created the Mulchand Emel Asnani Foundation to honour the life of Emel's original CEO. The foundation works directly with Ijora Oloye Nursery and Primary School in Lagos."
        image="csr-hero"
        imageAlt="School supplies donated by the foundation"
      />
      <section className="border-b border-line">
        <dl className="container-x grid gap-10 py-16 sm:grid-cols-3">
          {FACTS.map(([v, l]) => (
            <div key={v} className="border-l border-line pl-5">
              <dd className="text-[36px] leading-none font-semibold text-ink">{v}</dd>
              <dt className="mt-3 leading-relaxed">{l}</dt>
            </div>
          ))}
        </dl>
      </section>
      <section className="section">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div id="school-books" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold">School books contribution</h2>
            <p className="mt-4 text-lg leading-relaxed">The foundation supplies exercise books and pens so every pupil has what they need to learn.</p>
          </div>
          <div id="daily-needs" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold">School daily needs contribution</h2>
            <p className="mt-4 text-lg leading-relaxed">Monthly donations cover everyday items such as water bottles and stationery.</p>
          </div>
        </div>
      </section>
      <section className="section border-t border-line bg-paper">
        <div className="container-x max-w-3xl">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Support the foundation</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Support from partners and clients is welcome as the foundation continues its work with the school. Write to{" "}
            <a className="text-navy underline underline-offset-2" href={`mailto:${COMPANY.email}?subject=Mulchand%20Emel%20Asnani%20Foundation`}>{COMPANY.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
