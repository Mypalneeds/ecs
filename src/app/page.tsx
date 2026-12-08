import Link from "next/link";
import Img from "@/components/Img";
import { CtaBand, FaqList } from "@/components/Blocks";
import { Arrow, BizTag, External, JsonLd, SectionHead, btn } from "@/components/ui";
import { BUSINESSES, CLIENTS, FAQ, INDUSTRIES, STATS, TESTIMONIALS, byKey } from "@/lib/content";
import { faqLd, graph, pageMeta } from "@/lib/seo";

const TITLE = "ECS Group | Retail, Warehouse, Packaging and Branding Solutions in Nigeria";
const DESC =
  "ECS Group (Emel Corporate Solutions Limited) is the Lagos parent of FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions, serving Nigerian businesses since 2009.";

export const metadata = pageMeta("/", TITLE, DESC);

export default function Home() {
  return (
    <>
      <JsonLd data={graph("/", TITLE, DESC, [], [faqLd(FAQ.slice(0, 5))])} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/img/home-hero.webp"
          srcSet="/assets/img/home-hero-960x540.webp 960w, /assets/img/home-hero.webp 1920w"
          sizes="100vw"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />
        <div className="container-x py-24 sm:py-32 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/70">ECS Group · Emel Corporate Solutions Limited</p>
            <h1 className="mt-5 text-[40px] leading-[1.05] font-semibold text-white sm:text-[56px] lg:text-[64px]">
              One group behind Nigeria&apos;s stores, warehouses and brands
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Since 2009, ECS Group has equipped supermarkets, kitchens, warehouses and FMCG brands through four specialist businesses.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/businesses/" className={btn.accent}>
                Explore our businesses <Arrow />
              </Link>
              <Link href="/contact/" className={btn.ghostLight}>
                Talk to the group
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Group structure strip */}
      <section aria-label="ECS Group businesses" className="border-b border-line bg-white">
        <div className="container-x grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {BUSINESSES.map((b) => (
            <Link key={b.key} href={`/businesses/${b.key}/`} className="group flex flex-col gap-2 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
              <span className="h-0.5 w-8" style={{ background: b.accent }} />
              <span className="mt-3 text-lg font-semibold text-ink">{b.name}</span>
              <span className="text-[15px] leading-relaxed">{b.short}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm text-muted group-hover:text-navy">
                Formerly {b.former} <Arrow className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-paper">
        <dl className="container-x grid grid-cols-2 gap-x-8 gap-y-10 py-16 md:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.label} className="border-l border-line pl-5">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="mt-2 text-[34px] leading-none font-semibold tracking-tight text-ink tabular-nums sm:text-[40px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Businesses */}
      <section className="section">
        <div className="container-x">
          <SectionHead
            title="Four specialist businesses, one accountable group"
            intro="Each business has its own team, website and contact lines. ECS Group stands behind all four with shared standards, finance and a single point of contact for large projects."
          />
          <div className="space-y-20">
            {BUSINESSES.map((b, i) => (
              <article key={b.key} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Img
                  name={`business-${b.image}-card`}
                  alt={b.short}
                  accent={b.accent}
                  ratio="aspect-[4/3]"
                  className={`rounded-xl ${i % 2 ? "lg:order-2" : ""}`}
                />
                <div>
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                    Formerly {b.former} · since {b.since}
                  </p>
                  <h3 className="mt-4 text-[28px] leading-tight font-semibold">
                    <Link href={`/businesses/${b.key}/`} className="hover:text-navy">
                      {b.name}
                    </Link>
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed">{b.lede}</p>
                  <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
                    {b.links.slice(0, 4).map((l) => (
                      <li key={l.href} className="border-b border-line">
                        <a href={l.href} className="flex items-center justify-between gap-3 py-3 text-[15px] font-medium text-ink hover:text-navy">
                          {l.label} <External className="text-muted" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={b.url} className={btn.primary}>
                      Visit {b.domain}
                    </a>
                    <Link href={`/businesses/${b.key}/`} className={btn.outline}>
                      About {b.name}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <SectionHead
            title="Solutions by industry"
            intro="Most projects need more than one business. Start with your industry to see which parts of ECS Group cover it."
          >
            <Link href="/industries/" className="inline-flex items-center gap-1.5 font-medium text-navy">
              All industries <Arrow />
            </Link>
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.key}
                href={`/industries/${ind.key}/`}
                className="group flex flex-col rounded-xl border border-line bg-white p-7 transition-colors hover:border-ink/30"
              >
                <h3 className="text-xl font-semibold">{ind.name}</h3>
                <p className="mt-3 leading-relaxed">{ind.intro}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {ind.rows.map((r) => (
                    <BizTag key={r.business} k={r.business} />
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-navy">
                  See the full solution <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="section">
        <div className="container-x">
          <SectionHead title="Trusted by Nigerian and international businesses">
            <Link href="/projects/" className="inline-flex items-center gap-1.5 font-medium text-navy">
              Projects and clients <Arrow />
            </Link>
          </SectionHead>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-6 text-[15px] font-medium text-muted">
            {CLIENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <figure key={t.who} className="flex flex-col">
                <blockquote className="text-[17px] leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-medium text-ink">{t.who}</span>
                  <span className="mt-1 block text-muted">Client of {byKey(t.business).name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CSR */}
      <section className="section border-t border-line bg-paper">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[36px]">Common questions</h2>
            <div className="mt-8">
              <FaqList items={FAQ.slice(0, 5)} />
            </div>
            <Link href="/faq/" className="mt-6 inline-flex items-center gap-1.5 font-medium text-navy">
              All questions <Arrow />
            </Link>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-line bg-white p-8">
              <p className="text-sm text-muted">Community</p>
              <h2 className="mt-3 text-2xl font-semibold">Mulchand Emel Asnani Foundation</h2>
              <p className="mt-4 leading-relaxed">
                Since April 2022 our foundation has supported the 1,000+ pupils of Ijora Oloye Nursery and Primary School in Lagos with monthly
                donations of books and school supplies.
              </p>
              <Link href="/csr/" className="mt-6 inline-flex items-center gap-1.5 font-medium text-navy">
                Our CSR work <Arrow />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
