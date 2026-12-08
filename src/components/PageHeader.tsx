import Link from "next/link";
import type { ReactNode } from "react";
import Img from "./Img";

export default function PageHeader({
  crumbs,
  title,
  lead,
  kicker,
  image,
  imageAlt = "",
  accent,
  children,
}: {
  crumbs: [string, string][];
  title: string;
  lead?: string;
  kicker?: ReactNode;
  image?: string;
  imageAlt?: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-x pt-8 pb-16 sm:pb-20">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">Home</Link>
            </li>
            {crumbs.map(([n, u], i) => (
              <li key={u} className="flex items-center gap-1.5">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-ink">{n}</span>
                ) : (
                  <Link href={u} className="hover:text-ink">{n}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`mt-10 grid items-center gap-12 ${image ? "lg:grid-cols-2" : ""}`}>
          <div className="max-w-2xl">
            {kicker && <div className="mb-5 text-sm font-medium text-muted">{kicker}</div>}
            <h1 className="text-[36px] leading-[1.08] font-semibold sm:text-[48px]">{title}</h1>
            {lead && <p className="mt-6 text-lg leading-relaxed sm:text-xl">{lead}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {image && <Img name={image} alt={imageAlt} priority accent={accent} className="rounded-xl" sizes="(max-width: 1024px) 100vw, 600px" />}
        </div>
      </div>
    </section>
  );
}
