import Link from "next/link";
import { BUSINESSES, COMPANY } from "@/lib/content";

const GROUP = [
  ["About ECS", "/about/"],
  ["Leadership", "/leadership/"],
  ["Solutions by industry", "/industries/"],
  ["Projects and clients", "/projects/"],
  ["Certifications", "/certifications/"],
  ["CSR and foundation", "/csr/"],
  ["FAQ", "/faq/"],
  ["Contact", "/contact/"],
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-[15px] text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="inline-block rounded-md bg-white px-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.png" alt="ECS Innovative Solutions" width={266} height={100} className="h-9 w-auto" loading="lazy" />
          </div>
          <p className="mt-6 max-w-sm leading-relaxed">
            {COMPANY.legalName}. The Lagos group behind four specialist B2B businesses, serving Nigeria since {COMPANY.founded}.
          </p>
          <address className="mt-6 leading-relaxed not-italic">
            {COMPANY.street}
            <br />
            {COMPANY.locality}, {COMPANY.region}, Nigeria
            <br />
            <a className="text-white hover:underline" href={`tel:${COMPANY.tel}`}>
              {COMPANY.phone}
            </a>
            <br />
            <a className="text-white hover:underline" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
          </address>
        </div>
        <div className="md:col-span-5">
          <h2 className="text-sm font-semibold text-white">Our businesses</h2>
          <ul className="mt-4 space-y-3">
            {BUSINESSES.map((b) => (
              <li key={b.key} className="flex flex-wrap items-baseline gap-x-2">
                <span className="h-1.5 w-1.5 translate-y-[-2px] rounded-full" style={{ background: b.accent }} />
                <a href={b.url} className="text-white hover:underline">
                  {b.name}
                </a>
                <span className="text-sm text-white/50">formerly {b.former}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-white">Group</h2>
          <ul className="mt-4 space-y-3">
            {GROUP.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© 2009–2026 {COMPANY.legalName}. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/privacy-policy/" className="hover:text-white">Privacy</Link>
            <Link href="/terms-conditions/" className="hover:text-white">Terms</Link>
            <a href={COMPANY.social.linkedin} rel="me" className="hover:text-white">LinkedIn</a>
            <a href={COMPANY.social.facebook} rel="me" className="hover:text-white">Facebook</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
