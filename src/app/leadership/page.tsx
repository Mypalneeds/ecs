import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { CtaBand } from "@/components/Blocks";
import { JsonLd } from "@/components/ui";
import { BUSINESSES } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Leadership | ECS Group";
const D = "The founding story and business leadership behind ECS Group and its four businesses: FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions.";
export const metadata = pageMeta("/leadership/", T, D);

// Leadership profiles: add entries here once ECS supplies names, roles, photos and bios.
// Do not publish invented profiles.
const PEOPLE: { name: string; role: string; bio: string; photo?: string }[] = [];

export default function Leadership() {
  return (
    <>
      <JsonLd data={graph("/leadership/", T, D, [["About", "/about/"], ["Leadership", "/leadership/"]])} />
      <PageHeader
        crumbs={[["About", "/about/"], ["Leadership", "/leadership/"]]}
        title="Leadership"
        lead="ECS Group is a family-founded Nigerian business. Its founders have run diverse businesses in Nigeria for over fifty years, and each of the four businesses is led by its own management team."
      />
      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">In memory of our founder</h2>
            <p className="mt-6 text-lg leading-relaxed">
              Mulchand Emel Asnani was the original CEO of Emel. In April 2022 the group created the{" "}
              <Link href="/csr/" className="text-navy underline underline-offset-2">Mulchand Emel Asnani Foundation</Link> to honour his life and
              continue his commitment to the Lagos community.
            </p>
          </div>
          <div>
            <h2 className="text-[28px] font-semibold sm:text-[32px]">Business leadership</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {BUSINESSES.map((b) => (
                <li key={b.key} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span className="flex items-center gap-3 font-medium text-ink">
                    <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                    {b.name}
                  </span>
                  <span className="text-[15px]">
                    <a href={`tel:${b.tel.replace(/\s/g, "")}`} className="hover:text-navy">{b.tel}</a>
                    <span className="mx-2 text-line">|</span>
                    <a href={b.url} className="text-navy hover:underline">{b.domain}</a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {PEOPLE.length > 0 && (
          <div className="container-x mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {PEOPLE.map((p) => (
              <article key={p.name}>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-muted">{p.role}</p>
                <p className="mt-3 leading-relaxed">{p.bio}</p>
              </article>
            ))}
          </div>
        )}
      </section>
      <CtaBand title="Want to speak to the group's management?" text="Write to us and your message will reach the right director." />
    </>
  );
}
