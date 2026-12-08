import PageHeader from "@/components/PageHeader";
import { JsonLd, btn } from "@/components/ui";
import { BUSINESSES, COMPANY, SITE } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Contact ECS Group | Isolo, Lagos";
const D = "Contact ECS Group (Emel Corporate Solutions Limited) in Isolo, Lagos, or reach FERS, EPS Nigeria, Foodpack Solutions and CBS directly.";
export const metadata = pageMeta("/contact/", T, D);

export default function Contact() {
  return (
    <>
      <JsonLd data={graph("/contact/", T, D, [["Contact", "/contact/"]], [{ "@type": "ContactPage", url: SITE + "/contact/" }])} />
      <PageHeader
        crumbs={[["Contact", "/contact/"]]}
        title="Contact ECS Group"
        lead="For group enquiries, partnerships, supplier or media questions, contact ECS Group. For a quote, the fastest route is the business that handles it."
        image="contact-hero"
        imageAlt="ECS Group reception, Lagos"
      >
        <a className={btn.primary} href={`mailto:${COMPANY.email}?subject=Enquiry%20from%20ecs.com.ng`}>Email the group</a>
        <a className={btn.outline} href={`https://wa.me/${COMPANY.tel.replace("+", "")}`}>WhatsApp</a>
      </PageHeader>
      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold">Group office</h2>
            <address className="mt-6 space-y-1 text-[17px] leading-relaxed not-italic">
              <p className="font-medium text-ink">{COMPANY.legalName}</p>
              <p>{COMPANY.street}</p>
              <p>{COMPANY.locality}, {COMPANY.region}, Nigeria</p>
              <p className="pt-4"><a className="text-navy hover:underline" href={`tel:${COMPANY.tel}`}>{COMPANY.phone}</a></p>
              <p><a className="text-navy hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
            </address>
            <a className="mt-6 inline-block text-[15px] font-medium text-navy hover:underline" href="https://www.google.com/maps/search/?api=1&query=Cowbell+Way+Isolo+Industrial+Estate+Lagos">
              Open in Google Maps
            </a>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-semibold">Contact a business directly</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {BUSINESSES.map((b) => (
                <div key={b.key} className="rounded-xl border border-line p-6">
                  <p className="flex items-center gap-2 font-semibold text-ink">
                    <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                    {b.name}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed">{b.short}</p>
                  <div className="mt-4 space-y-1 text-[15px]">
                    <p><a className="text-navy hover:underline" href={`tel:${b.tel.replace(/\s/g, "")}`}>{b.tel}</a></p>
                    <p><a className="break-all text-navy hover:underline" href={`mailto:${b.email}`}>{b.email}</a></p>
                    <p><a className="text-navy hover:underline" href={b.url}>{b.domain}</a></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
