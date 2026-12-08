import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { CtaBand } from "@/components/Blocks";
import { Arrow, JsonLd } from "@/components/ui";
import { BUSINESSES, COMPANY } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "About ECS Group | Emel Corporate Solutions Limited, Lagos";
const D = "ECS Group was founded in Lagos in 2009. Learn its history, vision, values and how FERS, EPS Nigeria, Foodpack Solutions and CBS fit together.";
export const metadata = pageMeta("/about/", T, D);

const HISTORY = [
  ["2009", "Emel Corporate Solutions Limited is founded in Lagos. Warehousing and promotions work begins."],
  ["2015", "ECS Retail opens to furnish supermarkets, kitchens and bakeries."],
  ["2019", "ECS Foodpack begins manufacturing paper cups in Lagos."],
  ["2022", "The Mulchand Emel Asnani Foundation is created in honour of the company's original CEO."],
  ["Today", "The four divisions trade as FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions."],
];
const VALUES = [
  ["Conscientious", "We keep every commitment and timeline and aim for precise, high-quality results."],
  ["Customer-centric", "We aim for complete customer satisfaction and act on client feedback."],
  ["Integrity", "We are honest, transparent and trustworthy with every stakeholder."],
  ["Result-oriented", "We stay focused on goals and treat challenges as problems to solve."],
  ["Teamwork", "We are respectful and supportive, and we encourage ownership."],
  ["Growth", "We coach and develop our people, and we recognise and reward success."],
];

export default function About() {
  return (
    <>
      <JsonLd data={graph("/about/", T, D, [["About", "/about/"]])} />
      <PageHeader
        crumbs={[["About", "/about/"]]}
        title="About ECS Group"
        lead={`${COMPANY.legalName} (ECS), established in ${COMPANY.founded}, provides purpose-built B2B solutions to businesses in Nigeria and West Africa. Our founders bring over fifty years of experience running businesses in the country.`}
        image="about-hero"
        imageAlt="ECS Group offices in Isolo Industrial Estate, Lagos"
      />
      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">Vision and mission</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-sm text-muted">Vision</dt>
                <dd className="mt-1 text-xl font-medium text-ink">To be the most sought-after B2B solutions provider in sub-Saharan Africa.</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Mission</dt>
                <dd className="mt-1 text-xl font-medium text-ink">We provide optimal, innovative and timely B2B solutions that help our clients grow.</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">How the group is organised</h2>
            <p className="mt-6 leading-relaxed">
              ECS Group is the parent company. Each of its four businesses trades under its own name, with its own specialists, website and
              contact lines, while sharing the group&apos;s finance, standards and Isolo base.
            </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {BUSINESSES.map((b) => (
                <li key={b.key}>
                  <Link href={`/businesses/${b.key}/`} className="flex items-center justify-between gap-4 py-4 hover:text-navy">
                    <span className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                      <span className="font-medium text-ink">{b.name}</span>
                      <span className="hidden text-sm text-muted sm:inline">formerly {b.former}</span>
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Our history</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-5">
            {HISTORY.map(([y, t]) => (
              <li key={y} className="border-t-2 border-navy pt-5">
                <p className="text-2xl font-semibold text-ink">{y}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Our values</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(([n, t]) => (
              <div key={n}>
                <h3 className="text-lg font-semibold">{n}</h3>
                <p className="mt-2 leading-relaxed">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t border-line bg-paper">
        <div className="container-x">
          <h2 className="text-[28px] font-semibold sm:text-[32px]">Former names</h2>
          <p className="mt-4 max-w-2xl text-lg">Many clients still know our businesses by their earlier ECS names. They are the same teams.</p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead className="border-b border-line text-sm text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Former name</th>
                  <th className="px-5 py-3 font-medium">Business today</th>
                  <th className="px-5 py-3 font-medium">Website</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {BUSINESSES.map((b) => (
                  <tr key={b.key}>
                    <td className="px-5 py-4">{b.former}</td>
                    <td className="px-5 py-4 font-medium text-ink">{b.full}</td>
                    <td className="px-5 py-4">
                      <a href={b.url} className="text-navy hover:underline">{b.domain}</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
