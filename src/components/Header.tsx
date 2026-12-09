import Link from "next/link";
import { BUSINESSES, COMPANY, INDUSTRIES } from "@/lib/content";
import { DETAIL } from "@/lib/group";
import MobileNav from "./MobileNav";
import Dropdown from "./Dropdown";
import { Arrow, btn } from "./ui";

const Chevron = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-data-[open=true]:rotate-180" fill="none" aria-hidden="true">
    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const link = "whitespace-nowrap text-[15px] font-medium text-body transition-colors hover:text-ink";

export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>

      {/* Utility bar */}
      <div className="hidden bg-navy-950 text-[13px] whitespace-nowrap text-white/70 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-6">
          <p className="flex items-center gap-5">
            <a href={`tel:${COMPANY.tel}`} className="hover:text-white">{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a>
            <span className="hidden xl:inline">Mon to Fri, 8am to 5pm WAT</span>
          </p>
          <nav aria-label="Group websites" className="flex items-center gap-4">
            <span className="hidden text-white/45 lg:inline">Our websites</span>
            {BUSINESSES.map((b) => (
              <a key={b.key} href={b.url} className="flex items-center gap-1.5 hover:text-white">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: b.accent }} />
                {b.name.replace("Creative Branding Solutions", "CBS")}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-x flex h-[72px] items-center justify-between gap-8">
          <Link href="/" aria-label="ECS Group home" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.png" alt="ECS Innovative Solutions" width={266} height={100} className="h-10 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden h-full items-center gap-5 lg:flex xl:gap-7">
            <Link href="/about/" className={link}>About</Link>

            {/* Businesses mega menu */}
            <Dropdown className="static flex h-full items-center">
              <Link href="/businesses/" className={`${link} flex items-center gap-1`} aria-haspopup="true">
                Our businesses <Chevron />
              </Link>
              <div className="invisible absolute inset-x-0 top-full translate-y-1 border-b border-line bg-white opacity-0 shadow-[0_24px_48px_-24px_rgba(11,18,32,0.25)] transition-all duration-200 group-data-[open=true]:visible group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100">
                <div className="container-x grid grid-cols-12 gap-8 py-8">
                  <div className="col-span-9 grid grid-cols-2 gap-3">
                    {BUSINESSES.map((b) => (
                      <div key={b.key} className="flex gap-4 rounded-xl p-3 transition-colors hover:bg-paper">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/assets/img/business-${b.image}-card-600x450.webp`} alt="" width={600} height={450} loading="lazy" className="h-24 w-32 shrink-0 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <Link href={`/businesses/${b.key}/`} className="flex items-center gap-2 font-semibold text-ink hover:text-navy">
                            <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                            {b.name}
                          </Link>
                          <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted">{DETAIL[b.key].tagline}</p>
                          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[13px]">
                            {DETAIL[b.key].services.slice(0, 3).map((s) => (
                              <a key={s.href} href={s.href} className="text-body hover:text-navy">{s.title}</a>
                            ))}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="col-span-3 flex flex-col justify-between rounded-xl bg-navy-950 p-6 text-white">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">ECS Group</p>
                      <p className="mt-3 text-lg leading-snug font-semibold">One group, four specialists, every stage of your project.</p>
                    </div>
                    <Link href="/businesses/" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:underline">
                      Compare all four <Arrow />
                    </Link>
                  </div>
                </div>
              </div>
            </Dropdown>

            {/* Industries menu */}
            <Dropdown className="relative flex h-full items-center">
              <Link href="/industries/" className={`${link} flex items-center gap-1`} aria-haspopup="true">
                Industries <Chevron />
              </Link>
              <div className="invisible absolute top-full left-1/2 w-[380px] -translate-x-1/2 translate-y-1 rounded-b-xl border border-t-0 border-line bg-white p-3 opacity-0 shadow-[0_24px_48px_-24px_rgba(11,18,32,0.25)] transition-all duration-200 group-data-[open=true]:visible group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100">
                {INDUSTRIES.map((i) => (
                  <Link key={i.key} href={`/industries/${i.key}/`} className="block rounded-lg p-3 hover:bg-paper">
                    <span className="font-semibold text-ink">{i.name}</span>
                    <span className="mt-1 flex gap-1">
                      {i.rows.map((r) => (
                        <span key={r.business} className="h-1 w-6 rounded-full" style={{ background: BUSINESSES.find((b) => b.key === r.business)!.accent }} />
                      ))}
                    </span>
                  </Link>
                ))}
              </div>
            </Dropdown>

            <Link href="/projects/" className={link}>Projects</Link>
            <Link href="/certifications/" className={`${link} hidden xl:inline`}>Standards</Link>
            <Link href="/csr/" className={link}>CSR</Link>
            <Link href="/faq/" className={link}>FAQ</Link>
            <Link href="/contact/" className={link}>Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact/" className={`${btn.accent} hidden sm:inline-flex`}>
              Start a project
            </Link>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
