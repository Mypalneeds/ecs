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
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  accent,
}: {
  name: string;
  alt: string;
  className?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  accent?: string;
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
  const small = fs.readdirSync(DIR).find((f) => f.startsWith(`${name}-`) && /-\d+x\d+\.webp$/.test(f));
  const sw = small ? Number(small.match(/-(\d+)x\d+\.webp$/)![1]) : 0;
  const card = name.endsWith("-card");
  const w = card || name === "og-default" ? 1200 : 1920;
  const h = card ? 900 : name === "og-default" ? 630 : 1080;
  return (
    <div className={`relative overflow-hidden bg-paper ${ratio} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/assets/img/${name}.webp`}
        srcSet={small ? `/assets/img/${small} ${sw}w, /assets/img/${name}.webp ${w}w` : undefined}
        sizes={sizes}
        width={w}
        height={h}
        alt={text}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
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
