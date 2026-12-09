import Link from "next/link";
import { BUSINESSES, COMPANY, INDUSTRIES } from "@/lib/content";
import { DETAIL } from "@/lib/group";
import { Arrow } from "./ui";

const GROUP = [
  ["About ECS", "/about/"],
  ["Leadership", "/leadership/"],
  ["Projects and clients", "/projects/"],
  ["Standards and certifications", "/certifications/"],
  ["CSR and foundation", "/csr/"],
  ["FAQ", "/faq/"],
  ["Contact", "/contact/"],
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-[15px] text-white/65">
      {/* Business directory */}
      <div className="border-b border-white/10">
        <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESSES.map((b) => (
            <div key={b.key}>
              <a href={b.url} className="group flex items-center gap-2 text-lg font-semibold text-white">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.accent }} />
                {b.name}
                <Arrow className="opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <p className="mt-1 text-sm text-white/65">formerly {b.former} · {b.domain}</p>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {DETAIL[b.key].services.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="hover:text-white">{s.title}</a>
                  </li>
                ))}
                <li>
                  <Link href={`/businesses/${b.key}/`} className="text-white/90 hover:text-white">
                    {b.name} in ECS Group →
                  </Link>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="inline-block rounded-md bg-white px-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.webp" alt="ECS Innovative Solutions" width={212} height={80} className="h-9 w-auto" loading="lazy" />
          </div>
          <p className="mt-6 max-w-sm leading-relaxed">
            {COMPANY.legalName}. The Lagos group behind four specialist B2B businesses, serving Nigeria since {COMPANY.founded}.
          </p>
          <address className="mt-6 leading-relaxed not-italic">
            {COMPANY.street}
            <br />
            {COMPANY.locality}, {COMPANY.region}, Nigeria
            <br />
            <a className="text-white hover:underline" href={`tel:${COMPANY.tel}`}>{COMPANY.phone}</a>
            <span className="mx-2 text-white/30">·</span>
            <a className="text-white hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </address>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold text-white">Solutions by industry</h2>
          <ul className="mt-4 space-y-3">
            {INDUSTRIES.map((i) => (
              <li key={i.key}>
                <Link href={`/industries/${i.key}/`} className="hover:text-white">{i.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-white">Group</h2>
          <ul className="mt-4 space-y-3">
            {GROUP.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-white">{l}</Link>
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
            <a href="/llms.txt" className="hover:text-white">llms.txt</a>
            <a href={COMPANY.social.linkedin} rel="me" className="hover:text-white">LinkedIn</a>
            <a href={COMPANY.social.facebook} rel="me" className="hover:text-white">Facebook</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
