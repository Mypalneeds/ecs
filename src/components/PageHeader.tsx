import Link from "next/link";
import type { ReactNode } from "react";
import Img, { hasImage } from "./Img";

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
  const bg = image && hasImage(image) ? image : "home-figures-bg";
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Img name={bg} alt={imageAlt} priority phone accent={accent} ratio="" sizes="100vw" className="!absolute inset-0 -z-30 opacity-60 [&_img]:object-[70%_center]" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/25" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full blur-3xl" style={{ background: accent ? `${accent}55` : "rgba(224,27,36,0.25)" }} />
      <div className="container-x pt-8 pb-20 sm:pb-24 lg:pb-28">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            {crumbs.map(([n, u], i) => (
              <li key={u} className="flex items-center gap-1.5">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-white">{n}</span>
                ) : (
                  <Link href={u} className="hover:text-white">{n}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-14 max-w-3xl sm:mt-20">
          {kicker && <div className="mb-5 text-sm font-medium text-white/75">{kicker}</div>}
          <h1 className="text-[40px] leading-[1.05] font-semibold text-white sm:text-[56px]">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{lead}</p>}
          {children && (
            <div className="mt-9 flex flex-wrap gap-3 [&>a:first-child]:!bg-brand-red [&>a:first-child]:!text-white [&>a:not(:first-child)]:!border-white/30 [&>a:not(:first-child)]:!bg-transparent [&>a:not(:first-child)]:!text-white [&>a:not(:first-child)]:hover:!bg-white/10">
              {children}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-1">
        <span className="flex-1 bg-[#0b7fab]" />
        <span className="flex-1 bg-[#d9601a]" />
        <span className="flex-1 bg-[#2f8a45]" />
        <span className="flex-1 bg-[#b0236f]" />
      </div>
    </section>
  );
}
