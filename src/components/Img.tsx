import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import alts from "@data/alt-text.json";

const DIR = path.join(process.cwd(), "public", "assets", "img");
const ALT = alts as Record<string, string>;

/** A WebP from /public/assets/img with its smaller export as srcset, or a quiet
 *  patterned placeholder while the image has not been supplied yet. */
export default function Img({
  name,
  alt,
  className = "",
  ratio = "aspect-[16/9]",
  sizes = "(max-width: 768px) 92vw, 50vw",
  priority = false,
  accent,
  phone = false,
}: {
  name: string;
  alt: string;
  className?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  accent?: string;
  /** Serve the centre-cropped portrait export on phones. */
  phone?: boolean;
}) {
  const text = ALT[name] ?? alt;
  if (!hasImage(name)) {
    return (
      <div
        role="img"
        aria-label={text}
        className={`placeholder-img relative overflow-hidden ${ratio} ${className}`}
        style={accent ? ({ "--accent": accent } as CSSProperties) : undefined}
      />
    );
  }
  const card = name.endsWith("-card");
  const w = card || name === "og-default" ? 1200 : 1920;
  const h = card ? 900 : name === "og-default" ? 630 : 1080;
  return (
    <div className={`relative overflow-hidden bg-paper ${ratio} ${className}`}>
      {phone && mobileSrc(name) ? (
        <picture>
          <source media="(max-width: 640px)" srcSet={mobileSrc(name)} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/assets/img/${name}.webp`}
            srcSet={srcSet(name, w)}
            sizes={sizes}
            width={w}
            height={h}
            alt={text}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/assets/img/${name}.webp`}
            srcSet={srcSet(name, w)}
            sizes={sizes}
            width={w}
            height={h}
            alt={text}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </>
      )}
    </div>
  );
}

/** Smaller exports of an image (name-WxH.webp), smallest first. */
export function variants(name: string): [string, number][] {
  const re = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-(\\d+)x\\d+\\.webp$`);
  return fs
    .readdirSync(DIR)
    .map((f) => [f, f.match(re)] as const)
    .filter((x): x is readonly [string, RegExpMatchArray] => !!x[1])
    .map(([f, m]) => [f, Number(m[1])] as [string, number])
    .sort((a, b) => a[1] - b[1]);
}

/** srcset with every export plus the original at width `full`. */
export function srcSet(name: string, full = 1920) {
  const v = variants(name);
  if (!v.length) return undefined;
  return [...v.map(([f, w]) => `/assets/img/${f} ${w}w`), `/assets/img/${name}.webp ${full}w`].join(", ");
}

/** A centre-cropped portrait version for phones, when one exists. */
export function mobileSrc(name: string) {
  return fs.existsSync(path.join(DIR, `${name}-mobile.webp`)) ? `/assets/img/${name}-mobile.webp` : undefined;
}

export function hasImage(name: string) {
  return fs.existsSync(path.join(DIR, `${name}.webp`));
}

/** The first of the given images that exists, else the first name (renders a placeholder). */
export function pick(...names: string[]) {
  return names.find(hasImage) ?? names[0];
}

/** Stand-in images for industries until their own photos are supplied. */
export const INDUSTRY_FALLBACK: Record<string, string> = {
  "industry-retail": "business-fers-card",
  "industry-bakery-qsr": "foodpack-burger",
  "industry-warehouse": "business-eps-card",
  "industry-fmcg": "business-cbs-card",
};
