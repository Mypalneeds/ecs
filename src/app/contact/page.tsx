import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Icon } from "@/components/Icons";
import { External, JsonLd, btn } from "@/components/ui";
import { BUSINESSES, COMPANY, SITE } from "@/lib/content";
import { BIZ_LOGO } from "@/lib/assets";
import { DETAIL } from "@/lib/group";
import { graph, pageMeta } from "@/lib/seo";

const T = "Contact ECS Group | Isolo, Lagos";
const D = "Contact ECS Group (Emel Corporate Solutions Limited) in Isolo, Lagos, or reach FERS, EPS Nigeria, Foodpack Solutions and CBS directly.";
export const metadata = pageMeta("/contact/", T, D);

const field = "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition-shadow placeholder:text-muted/70 focus:border-navy focus:ring-4 focus:ring-navy/10";
const label = "block text-sm font-medium text-ink";

export default function Contact() {
  const wa = `https://wa.me/${COMPANY.tel.replace("+", "")}`;
  const ways = [
    { icon: "phone", title: "Call us", value: COMPANY.phone, href: `tel:${COMPANY.tel}` },
    { icon: "mail", title: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}?subject=Enquiry%20from%20ecs.com.ng` },
    { icon: "chat", title: "WhatsApp", value: "Chat with the group", href: wa },
    { icon: "clock", title: "Office hours", value: "Mon to Fri, 8am to 5pm" },
  ];
  return (
    <>
      <JsonLd data={graph("/contact/", T, D, [["Contact", "/contact/"]], [{ "@type": "ContactPage", url: SITE + "/contact/" }])} />
      <PageHeader
        crumbs={[["Contact", "/contact/"]]}
        title="Let's talk about your project"
        lead="Tell us what you are planning: a store, kitchen, warehouse, packaging run or campaign. We route every enquiry to the right ECS business and reply within one working day."
        image="contact-hero"
        imageAlt="ECS consultant discussing a project with a client"
      >
        <a className={btn.primary} href="#enquiry">Send an enquiry</a>
        <a className={btn.outline} href={wa}>WhatsApp us</a>
      </PageHeader>

      {/* Quick contact strip */}
      <section aria-label="Ways to reach us" className="relative z-10 -mt-12">
        <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-red text-white">
                  <Icon name={w.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{w.title}</span>
                  <span className="block truncate font-semibold text-ink">{w.value}</span>
                </span>
              </>
            );
            return (
              <li key={w.title}>
                {w.href ? (
                  <a href={w.href} className="flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_24px_48px_-28px_rgba(11,18,32,0.35)] transition-all hover:-translate-y-0.5 hover:border-ink/30">
                    {inner}
                  </a>
                ) : (
                  <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_24px_48px_-28px_rgba(11,18,32,0.35)]">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Form + office */}
      <section id="enquiry" className="section scroll-mt-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-line bg-paper p-7 sm:p-10 lg:col-span-7">
            <p className="eyebrow text-brand-red">Enquiry form</p>
            <h2 className="mt-3 text-[28px] leading-tight font-semibold sm:text-[34px]">Tell us what you need</h2>
            <p className="mt-3 leading-relaxed">Not sure which business you need? Choose "Not sure" and we will route it for you.</p>
            <form name="enquiry" method="POST" action="/contact/thanks/" data-netlify="true" netlify-honeypot="company-website" className="mt-8 grid gap-5 sm:grid-cols-2">
              <input type="hidden" name="form-name" value="enquiry" />
              <p className="hidden">
                <label>
                  Leave this empty <input name="company-website" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <label className={label}>
                Full name
                <input className={field} name="name" required autoComplete="name" placeholder="Your name" />
              </label>
              <label className={label}>
                Company
                <input className={field} name="company" autoComplete="organization" placeholder="Company name" />
              </label>
              <label className={label}>
                Email
                <input className={field} type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
              </label>
              <label className={label}>
                Phone or WhatsApp
                <input className={field} type="tel" name="phone" autoComplete="tel" placeholder="+234" />
              </label>
              <label className={label}>
                What do you need?
                <select className={field} name="business" defaultValue="Not sure">
                  <option>Not sure</option>
                  <option>Supermarket, kitchen or cold room (FERS)</option>
                  <option>Warehouse racking or inspection (EPS Nigeria)</option>
                  <option>Food packaging (Foodpack Solutions)</option>
                  <option>Branding, print or promotions (CBS)</option>
                  <option>More than one of these</option>
                </select>
              </label>
              <label className={label}>
                State
                <input className={field} name="state" placeholder="e.g. Lagos" />
              </label>
              <label className={`${label} sm:col-span-2`}>
                Your project
                <textarea className={`${field} min-h-36`} name="message" required placeholder="What are you planning, where, and by when?" />
              </label>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className={`${btn.accent} h-12 px-7 text-base`}>
                  Send enquiry
                </button>
                <span className="text-sm text-muted">We reply within one working day. Your details are used only to answer you.</span>
              </div>
            </form>
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative isolate overflow-hidden rounded-3xl bg-navy-950 p-8 text-white">
              <div className="grid-bg absolute inset-0 -z-10" />
              <p className="eyebrow text-white/55">Group office</p>
              <p className="mt-3 text-xl font-semibold">{COMPANY.legalName}</p>
              <address className="mt-5 space-y-3 not-italic">
                <p className="flex gap-3 text-white/80"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />{COMPANY.street}, {COMPANY.locality}, {COMPANY.region}, Nigeria</p>
                <p className="flex gap-3"><Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" /><a className="hover:underline" href={`tel:${COMPANY.tel}`}>{COMPANY.phone}</a></p>
                <p className="flex gap-3"><Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" /><a className="hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
              </address>
              <a className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:underline" href="https://www.google.com/maps/search/?api=1&query=Isolo+Industrial+Estate+Lagos">
                Open in Google Maps <External />
              </a>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line">
              <iframe
                title="Map of Isolo Industrial Estate, Lagos"
                src="https://www.google.com/maps?q=Isolo+Industrial+Estate,+Lagos,+Nigeria&z=14&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Businesses */}
      <section className="section border-t border-line bg-paper">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow text-brand-red">Fastest for quotes</p>
            <h2 className="mt-3 text-[28px] leading-tight font-semibold sm:text-[36px]">Contact a business directly</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESSES.map((b) => {
              const logo = BIZ_LOGO[b.key];
              const d = DETAIL[b.key];
              return (
                <article key={b.key} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="h-1.5" style={{ background: b.accent }} />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      {logo && (
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line" style={{ background: logo.onDark ? b.accent : "#fff" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={logo.src} alt="" className="h-9 w-9 object-contain" loading="lazy" />
                        </span>
                      )}
                      <span>
                        <span className="block font-semibold text-ink">{b.name}</span>
                        <span className="text-xs text-muted">{d.hours}</span>
                      </span>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed">{b.short}</p>
                    <ul className="mt-5 space-y-2.5 text-[15px]">
                      <li className="flex items-center gap-2.5"><Icon name="phone" className="h-4 w-4 shrink-0" /><a className="text-navy hover:underline" href={`tel:${b.tel.replace(/\s/g, "")}`}>{b.tel}</a></li>
                      <li className="flex items-center gap-2.5"><Icon name="mail" className="h-4 w-4 shrink-0" /><a className="break-all text-navy hover:underline" href={`mailto:${b.email}`}>{b.email}</a></li>
                      {d.whatsapp && <li className="flex items-center gap-2.5"><Icon name="chat" className="h-4 w-4 shrink-0" /><a className="text-navy hover:underline" href={d.whatsapp}>WhatsApp</a></li>}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 pt-6">
                      <a href={b.url} className="btn h-10 px-4 text-sm text-white" style={{ background: b.accent }}>Visit website <External /></a>
                      <Link href={`/businesses/${b.key}/`} className="btn h-10 border border-line px-4 text-sm text-ink hover:border-ink">About</Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
