import Link from "next/link";
import { BUSINESSES } from "@/lib/content";
import { Arrow, btn } from "./ui";

export default function Gone({ title, text }: { title: string; text: string }) {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <h1 className="text-[36px] leading-[1.08] font-semibold sm:text-[48px]">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed">{text}</p>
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
  );
}
