import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { CtaBand } from "@/components/Blocks";
import { Arrow, External, JsonLd } from "@/components/ui";
import { INDUSTRIES, byKey } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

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
          <h2 className="text-[28px] font-semibold sm:text-[32px]">What each ECS business covers</h2>
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {i.rows.map((r, n) => {
              const b = byKey(r.business);
              return (
                <li key={r.business} className="grid gap-4 py-8 md:grid-cols-12 md:items-center">
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-sm font-medium text-muted tabular-nums">{n + 1}</span>
                    <div>
                      <Link href={`/businesses/${b.key}/`} className="flex items-center gap-2 text-lg font-semibold text-ink hover:text-navy">
                        <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                        {b.name}
                      </Link>
                      <p className="text-sm text-muted">formerly {b.former}</p>
                    </div>
                  </div>
                  <p className="text-[17px] leading-relaxed md:col-span-5">{r.text}</p>
                  <a href={r.href} className="inline-flex items-center gap-1.5 font-medium text-navy md:col-span-3 md:justify-self-end">
                    View on {b.domain} <External />
                  </a>
                </li>
              );
            })}
          </ol>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {INDUSTRIES.filter((o) => o.key !== i.key).map((o) => (
              <Link key={o.key} href={`/industries/${o.key}/`} className="inline-flex items-center gap-1.5 font-medium text-navy">
                {o.name} <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
