import Link from "next/link";
import Img, { hasImage, pick, INDUSTRY_FALLBACK } from "@/components/Img";
import HeroSlider, { type Slide } from "@/components/HeroSlider";
import BusinessExplorer from "@/components/BusinessExplorer";
import { CtaBand, FaqList } from "@/components/Blocks";
import { Arrow, External, JsonLd, SectionHead, btn } from "@/components/ui";
import { BUSINESSES, FAQ, INDUSTRIES, TESTIMONIALS, byKey } from "@/lib/content";
import { DETAIL, GROUP_FIGURES, JOURNEY, LOCATIONS } from "@/lib/group";
import { BIZ_LOGO, CLIENT_LOGOS, PARTNER_LOGOS, WORK } from "@/lib/assets";
import { faqLd, graph, pageMeta } from "@/lib/seo";

const TITLE = "ECS Group | Retail, Warehouse, Packaging and Branding Solutions in Nigeria";
const DESC =
  "ECS Group (Emel Corporate Solutions Limited) is the Lagos parent of FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions, serving Nigerian businesses since 2009.";

export const metadata = pageMeta("/", TITLE, DESC);

const ALL_SLIDES: Slide[] = [
  {
    image: "home-hero",
    tab: "ECS Group",
    kicker: "ECS Group · Emel Corporate Solutions Limited · since 2009",
    title: "One group behind Nigeria's stores, warehouses and brands",
    text: "Four specialist businesses that equip supermarkets, kitchens, warehouses and FMCG brands, from the first rack to the last promotion.",
    cta: { label: "Explore our businesses", href: "#businesses" },
    secondary: { label: "Start a project", href: "/contact/" },
  },
  ...BUSINESSES.map((b) => ({
    image: `business-${b.image}-hero`,
    tab: b.name,
    kicker: `${b.name} · formerly ${b.former}`,
    title: DETAIL[b.key].tagline.replace(/\.$/, ""),
    text: b.lede,
    cta: { label: `Discover ${b.name}`, href: `/businesses/${b.key}/` },
    secondary: { label: `Visit ${b.domain}`, href: b.url },
    accent: b.accent,
  })),
];

const STANDARDS = [
  { title: "SSI SCHÄFER", text: "EPS Nigeria is the exclusive Nigerian partner of the German storage-systems maker.", business: "eps-nigeria" as const },
  { title: "SEMA rack inspection", text: "Certified inspectors assess any racking and issue a prioritised repair report.", business: "eps-nigeria" as const },
  { title: "FSSC 22000", text: "Foodpack's Lagos factory is certified by Bureau Veritas, valid to July 2028.", business: "foodpack-solutions" as const },
  { title: "Manufacturer warranties", text: "FERS supplies Moretti Forni, Bartech, Sirman, Waring and more, with local service.", business: "fers" as const },
];

export default function Home() {
  const slides = ALL_SLIDES.filter((s) => hasImage(s.image)).map((s) => ({ ...s, small: hasImage(`${s.image}-960x540`) ? `${s.image}-960x540.webp` : undefined }));
  const explorer = BUSINESSES.map((b) => ({
    key: b.key, name: b.name, former: b.former, since: b.since, url: b.url, domain: b.domain, accent: b.accent, image: b.image, lede: b.lede,
    tagline: DETAIL[b.key].tagline, stats: DETAIL[b.key].stats, services: DETAIL[b.key].services, partners: DETAIL[b.key].partners,
  }));
  const articles = (["fers", "foodpack-solutions"] as const).flatMap((k) => (DETAIL[k].articles ?? []).map((a) => ({ ...a, k })));
  return (
    <>
      <JsonLd data={graph("/", TITLE, DESC, [], [faqLd(FAQ.slice(0, 6))])} />

      <HeroSlider slides={slides} />

      {/* Business cards overlapping the hero */}
      <section aria-label="ECS Group businesses" className="relative z-30 -mt-16 sm:-mt-20">
        <div className="container-x flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto pb-6 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
          {BUSINESSES.map((b) => (
            <Link
              key={b.key}
              href={`/businesses/${b.key}/`}
              className="group flex w-[80%] shrink-0 snap-start flex-col sm:w-auto overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-30px_rgba(11,18,32,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_40px_70px_-30px_rgba(11,18,32,0.45)]"
            >
              <div className="relative">
                <Img
                  name={`business-${b.image}-card`}
                  alt={b.short}
                  accent={b.accent}
                  ratio="aspect-[16/10]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-ink">formerly {b.former}</span>
                {BIZ_LOGO[b.key] && (
                  <span className="absolute -bottom-6 right-4 z-10 grid h-14 w-14 place-items-center rounded-full border-4 border-white shadow-md" style={{ background: BIZ_LOGO[b.key]!.onDark ? b.accent : "#fff" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={BIZ_LOGO[b.key]!.src} alt={`${b.name} logo`} width={48} height={48} className="h-10 w-10 object-contain" loading="lazy" />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col border-t-[3px] p-5" style={{ borderColor: b.accent }}>
                <span className="text-lg font-semibold text-ink">{b.name}</span>
                <span className="mt-1.5 text-[15px] leading-snug">{b.short}</span>
                <span className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <span>
                    <span className="block text-2xl font-semibold tracking-tight tabular-nums" style={{ color: b.accent }}>{DETAIL[b.key].stats[0].value}</span>
                    <span className="text-[13px] text-muted">{DETAIL[b.key].stats[0].label}</span>
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-transparent group-hover:bg-navy group-hover:text-white">
                    <Arrow />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Intro statement */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brand-red">Who we are</p>
            <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold sm:text-[44px]">
              From the warehouse to the shop floor to the customer&apos;s hands, one Nigerian group covers every stage.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed lg:col-span-5 lg:pt-10">
            <p>
              ECS Group is the trading name of Emel Corporate Solutions Limited, founded in Lagos in 2009. What began as ECS Retail, ECS Warehousing,
              ECS Foodpack and ECS Promo is now four specialist businesses with their own teams, websites and service lines.
            </p>
            <p>The group stands behind all four with shared standards and finance, and one point of contact when a project needs more than one of them.</p>
            <Link href="/about/" className="inline-flex items-center gap-1.5 text-base font-medium text-navy">
              Our story <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Group figures */}
      <section aria-labelledby="figures" className="relative isolate overflow-hidden bg-navy-950 text-white">
        {hasImage("home-figures-bg") && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/assets/img/home-figures-bg.webp" srcSet="/assets/img/home-figures-bg-960x540.webp 960w, /assets/img/home-figures-bg.webp 1920w" sizes="100vw" alt="" width={1920} height={1080} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
        )}
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="container-x py-24 sm:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="figures" className="max-w-2xl text-[32px] leading-[1.1] font-semibold text-white sm:text-[44px]">
              The group in numbers
            </h2>
            <p className="max-w-md text-white/65">Each figure is published by the business that delivered it.</p>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
            {GROUP_FIGURES.map((f) => {
              const b = f.source === "group" ? null : byKey(f.source);
              return (
                <div key={f.label} className="bg-navy-950/80 p-6 backdrop-blur sm:p-8">
                  <dd className="text-[40px] leading-none font-semibold tracking-tight tabular-nums sm:text-[52px]">{f.value}</dd>
                  <dt className="mt-3 text-[15px] text-white/80">{f.label}</dt>
                  <p className="mt-4 flex items-center gap-1.5 text-xs text-white/45">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: b?.accent ?? "#e01b24" }} />
                    {b ? b.name : "ECS Group"}
                  </p>
                </div>
              );
            })}
            <Link href="/projects/" className="group flex flex-col justify-between bg-brand-red p-6 sm:p-8">
              <span className="text-lg leading-snug font-semibold">See the projects behind the numbers</span>
              <span className="mt-6 grid h-10 w-10 place-items-center rounded-full bg-white text-brand-red transition-transform group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
          </dl>
        </div>
      </section>

      {/* Explorer */}
      <section id="businesses" className="section scroll-mt-28 bg-paper">
        <div className="container-x">
          <SectionHead
            title="Explore the four businesses"
            intro="Pick a business to see what it does, what it has delivered and where to go next. Every link opens the right page on that business's own website."
          >
            <Link href="/businesses/" className="inline-flex items-center gap-1.5 font-medium text-navy">
              Compare all four <Arrow />
            </Link>
          </SectionHead>
          <BusinessExplorer items={explorer} />
        </div>
      </section>

      {/* Journey */}
      <section className="section">
        <div className="container-x">
          <SectionHead
            title="One partner, every stage"
            intro="A new supermarket, restaurant or distribution centre touches all four businesses. Brief ECS once and the right teams work to one plan."
          />
          <ol className="relative grid gap-6 md:grid-cols-4">
            <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-line via-ink/20 to-line md:block" />
            {JOURNEY.map((j, k) => {
              const b = byKey(j.business);
              return (
                <li key={j.stage} className="relative">
                  <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border-4 border-white text-lg font-semibold text-white shadow-md md:mx-0" style={{ background: b.accent }}>
                    {k + 1}
                  </span>
                  <Link href={`/businesses/${b.key}/`} className="group mt-6 block overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-ink/30">
                    <Img name={`business-${b.image}-card`} alt="" ratio="aspect-[16/9]" accent={b.accent} sizes="(max-width: 768px) 100vw, 25vw" className="[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                    <div className="p-5">
                      <p className="text-sm font-medium" style={{ color: b.accent }}>{b.name}</p>
                      <h3 className="mt-1 text-xl font-semibold">{j.stage}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed">{j.text}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Work mosaic */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="container-x">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-white/55">Inside our work</p>
              <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold text-white sm:text-[44px]">Built, installed and serviced by our own teams</h2>
            </div>
            <Link href="/projects/" className={btn.ghostLight}>
              See projects <Arrow />
            </Link>
          </div>
          <div className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4">
            {WORK.map((w) => {
              const b = byKey(w.business);
              return (
                <Link key={w.image} href={`/businesses/${b.key}/`} className={`group relative overflow-hidden rounded-2xl ${w.span}`}>
                  <Img name={w.image} alt={w.caption} ratio="" sizes="(max-width: 768px) 100vw, 50vw" className="!absolute inset-0 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="flex items-center gap-2 text-xs font-medium text-white/70">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: b.accent }} />
                      {b.name}
                    </p>
                    <p className="mt-1 text-lg font-semibold text-white">{w.caption}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <SectionHead title="Solutions by industry" intro="Start with your industry to see which parts of ECS Group cover it, and how.">
            <Link href="/industries/" className="inline-flex items-center gap-1.5 font-medium text-navy">
              All industries <Arrow />
            </Link>
          </SectionHead>
          <div className="grid gap-5 md:grid-cols-2">
            {INDUSTRIES.map((ind) => (
              <Link key={ind.key} href={`/industries/${ind.key}/`} className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl p-7 text-white">
                <Img name={pick(ind.image, INDUSTRY_FALLBACK[ind.image])} alt="" ratio="" sizes="(max-width: 768px) 100vw, 50vw" className="!absolute inset-0 -z-20 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
                <h3 className="text-2xl font-semibold text-white">{ind.name}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-white/80">{ind.intro}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {ind.rows.map((r) => {
                    const b = byKey(r.business);
                    return (
                      <span key={r.business} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: b.accent }} />
                        {b.name}
                      </span>
                    );
                  })}
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                  See the full solution <Arrow className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients" className="overflow-hidden border-b border-line pt-24 pb-4">
        <div className="container-x text-center">
          <h2 id="clients" className="eyebrow text-muted">Trusted by Nigerian and international brands</h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted">A selection of clients served by ECS Group businesses.</p>
        </div>
        <div className="relative mt-10 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee gap-4">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((c, k) => (
              <li key={k} aria-hidden={k >= CLIENT_LOGOS.length} className="grid h-24 w-44 shrink-0 place-items-center rounded-xl border border-line bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={k >= CLIENT_LOGOS.length ? "" : c.name} width={500} height={281} loading="lazy" className="max-h-full w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container-x">
          <SectionHead title="What clients say">
            <Link href="/projects/" className="inline-flex items-center gap-1.5 font-medium text-navy">
              Projects and clients <Arrow />
            </Link>
          </SectionHead>
          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t) => {
              const b = byKey(t.business);
              return (
                <figure key={t.who} className="flex flex-col rounded-2xl border border-line bg-white p-7">
                  <svg viewBox="0 0 32 32" className="h-8 w-8" style={{ color: b.accent }} aria-hidden="true">
                    <path fill="currentColor" d="M13 8H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h4v1a4 4 0 0 1-4 4v3a7 7 0 0 0 7-7V9a1 1 0 0 0-1-1Zm15 0h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h4v1a4 4 0 0 1-4 4v3a7 7 0 0 0 7-7V9a1 1 0 0 0-1-1Z" />
                  </svg>
                  <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-ink">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4 text-sm">
                    <span className="block font-semibold text-ink">{t.who}</span>
                    <span className="text-muted">Client of {b.name}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-brand-red">Standards</p>
            <h2 className="mt-4 text-[28px] leading-[1.15] font-semibold sm:text-[36px]">Partners and certifications that carry weight</h2>
            <p className="mt-4 text-lg leading-relaxed">Global manufacturers and independent certifiers stand behind the work of each business.</p>
            <Link href="/certifications/" className="mt-6 inline-flex items-center gap-1.5 font-medium text-navy">
              All standards <Arrow />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {STANDARDS.map((s) => {
              const b = byKey(s.business);
              return (
                <div key={s.title} className="rounded-2xl border border-line bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: b.accent }}>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                      <path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6l-8-3Z M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{s.text}</p>
                  <p className="mt-4 text-xs font-medium text-muted">{b.name}</p>
                </div>
              );
            })}
          </div>
          <div className="lg:col-span-12">
            <p className="text-sm font-medium text-muted">Authorised distributor and exclusive partner brands</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {PARTNER_LOGOS.map((p) => (
                <li key={p.name} className="grid h-20 place-items-center rounded-xl border border-line bg-white p-4" title={`${p.name}, via ${byKey(p.business).name}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.name} loading="lazy" className="max-h-12 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reach */}
      <section aria-labelledby="reach" className="relative isolate overflow-hidden bg-navy text-white">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-white/55">Where we work</p>
            <h2 id="reach" className="mt-4 text-[32px] leading-[1.1] font-semibold text-white sm:text-[44px]">Headquartered in Lagos. Installing in all 36 states.</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              Offices, a certified factory, dealers and installation crews put ECS teams within reach of clients across Nigeria, with past projects in Côte
              d&apos;Ivoire and Cameroon.
            </p>
            <Link href="/contact/" className={`${btn.accent} mt-8`}>
              Find the right contact <Arrow />
            </Link>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {LOCATIONS.map((l) => (
              <li key={l.city} className="bg-navy p-6">
                <p className="flex items-center gap-2 text-xl font-semibold">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-brand-red" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                  </svg>
                  {l.city}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{l.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Products strip */}
      {BUSINESSES.find((b) => b.gallery) && (
        <section className="section">
          <div className="container-x">
            <SectionHead title="Made in Lagos" intro="Foodpack Solutions prints and forms paper packaging for Nigerian food brands in its FSSC 22000 certified factory.">
              <a href="https://foodpacksolutions.com.ng/products.php" className="inline-flex items-center gap-1.5 font-medium text-navy">
                Shop the range <External />
              </a>
            </SectionHead>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {byKey("foodpack-solutions").gallery!.map((g) => (
                <a key={g.image} href={g.href} className="group relative overflow-hidden rounded-2xl">
                  <Img name={g.image} alt={g.label} ratio="aspect-[4/5]" sizes="(max-width: 1024px) 50vw, 25vw" className="[&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-white/95 px-4 py-3 text-[15px] font-semibold text-ink backdrop-blur">
                    {g.label} <External className="text-muted" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Insights */}
      {articles.length > 0 && (
        <section className="section border-t border-line bg-paper">
          <div className="container-x">
            <SectionHead title="Guides from our businesses" intro="Practical buying and set-up guides written by the FERS and Foodpack teams for Nigerian retailers, bakers, restaurants and food brands.">
              <span className="flex flex-wrap gap-5">
                <a href="https://fers.com.ng/blog/" className="inline-flex items-center gap-1.5 font-medium text-navy">FERS blog <External /></a>
                <a href="https://foodpacksolutions.com.ng/blog/" className="inline-flex items-center gap-1.5 font-medium text-navy">Foodpack blog <External /></a>
              </span>
            </SectionHead>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a, i) => {
                const b = byKey(a.k);
                const feature = i === 0;
                return (
                  <a
                    key={a.href}
                    href={a.href}
                    className={`group relative isolate flex flex-col overflow-hidden rounded-2xl bg-navy-950 text-white shadow-[0_20px_40px_-24px_rgba(11,18,32,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_60px_-28px_rgba(11,18,32,0.55)] ${
                      feature ? "min-h-[360px] sm:col-span-2" : "min-h-[360px]"
                    }`}
                  >
                    {a.image && (
                      <Img name={a.image} alt="" ratio="" sizes={feature ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"} className="!absolute inset-0 -z-20 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-110" />
                    )}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/45 to-transparent" />
                    <div className="absolute inset-x-0 top-0 -z-10 h-1" style={{ background: b.accent }} />
                    <div className="flex items-center justify-between gap-3 p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: b.accent }}>
                        {a.topic ?? "Guide"}
                      </span>
                      <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur">{b.name}</span>
                    </div>
                    <div className="mt-auto p-6 pt-0">
                      <h3 className={`leading-snug font-semibold text-white ${feature ? "text-2xl sm:text-[28px]" : "text-lg"}`}>{a.title}</h3>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors group-hover:text-white">
                        Read the guide
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition-transform group-hover:translate-x-1">
                          <Arrow />
                        </span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ and CSR */}
      <section className="section border-t border-line">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[28px] leading-[1.15] font-semibold sm:text-[36px]">Common questions</h2>
            <div className="mt-8">
              <FaqList items={FAQ.slice(0, 6)} />
            </div>
            <Link href="/faq/" className="mt-6 inline-flex items-center gap-1.5 font-medium text-navy">
              All questions <Arrow />
            </Link>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-32 overflow-hidden rounded-2xl bg-navy-950 text-white">
              <div className="p-8">
                <p className="eyebrow text-white/55">Community</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Mulchand Emel Asnani Foundation</h2>
                <p className="mt-4 leading-relaxed text-white/75">
                  Since April 2022 our foundation has supported the 1,000+ pupils of Ijora Oloye Nursery and Primary School in Lagos with monthly donations
                  of books and school supplies.
                </p>
                <Link href="/csr/" className="mt-6 inline-flex items-center gap-1.5 font-medium text-white hover:underline">
                  Our CSR work <Arrow />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
