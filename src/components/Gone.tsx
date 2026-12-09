import Link from "next/link";
import { BUSINESSES } from "@/lib/content";
import { Arrow, btn } from "./ui";
import Img from "./Img";

export default function Gone({ title, text, code = "404" }: { title: string; text: string; code?: string }) {
  return (
    <>
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Img name="404" alt="" priority ratio="" sizes="100vw" className="!absolute inset-0 -z-20 opacity-50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
      <div className="container-x py-24 sm:py-32">
        <p className="text-[96px] leading-none font-bold tracking-tighter text-white/15 sm:text-[160px]">{code}</p>
        <h1 className="mt-2 max-w-2xl text-[36px] leading-[1.08] font-semibold text-white sm:text-[52px]">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{text}</p>
      </div>
    </section>
    <section className="section">
      <div className="container-x max-w-3xl">
        <h2 className="text-2xl font-semibold">Looking for one of our businesses?</h2>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {BUSINESSES.map((b) => (
            <li key={b.key}>
              <a href={b.url} className="flex items-center justify-between gap-4 py-4 hover:text-navy">
                <span className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full" style={{ background: b.accent }} />
                  <span className="font-medium text-ink">{b.name}</span>
                  <span className="text-sm text-muted">formerly {b.former}</span>
                </span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
        <Link href="/" className={`${btn.primary} mt-10`}>ECS Group home</Link>
      </div>
    </section>
    </>
  );
}
