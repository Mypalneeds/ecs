import { COMPANY } from "@/lib/content";
import { btn } from "./ui";

export function CtaBand({
  title = "Planning a store, kitchen, warehouse or campaign?",
  text = "Tell us what you need. We will route it to the right ECS business and reply within one working day.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy">
      <div className="container-x flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-[28px] leading-[1.15] font-semibold text-white sm:text-[32px]">{title}</h2>
          <p className="mt-3 text-lg text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className={btn.accent} href={`mailto:${COMPANY.email}?subject=Enquiry%20from%20ecs.com.ng`}>
            Email {COMPANY.email}
          </a>
          <a className={btn.ghostLight} href={`tel:${COMPANY.tel}`}>
            Call {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-medium text-ink [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden="true" className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform group-open:rotate-45">
              <svg viewBox="0 0 10 10" className="h-2.5 w-2.5"><path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" /></svg>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl leading-relaxed [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mb-4">
      {children}
    </div>
  );
}
