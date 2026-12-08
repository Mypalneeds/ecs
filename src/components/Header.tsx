import Link from "next/link";
import { NAV } from "@/lib/content";
import MobileNav from "./MobileNav";
import { btn } from "./ui";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-8">
        <Link href="/" aria-label="ECS Group home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo.png" alt="ECS Innovative Solutions" width={266} height={100} className="h-10 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] font-medium text-body transition-colors hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact/" className={`${btn.primary} hidden sm:inline-flex`}>
            Contact us
          </Link>
          <MobileNav items={NAV} />
        </div>
      </div>
    </header>
  );
}
