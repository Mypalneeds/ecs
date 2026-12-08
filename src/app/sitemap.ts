import type { MetadataRoute } from "next";
import { BUSINESSES, INDUSTRIES, SITE } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-08");
  const paths: [string, number][] = [
    ["/", 1],
    ["/about/", 0.8],
    ["/leadership/", 0.6],
    ["/businesses/", 0.9],
    ...BUSINESSES.map((b) => [`/businesses/${b.key}/`, 0.9] as [string, number]),
    ["/industries/", 0.8],
    ...INDUSTRIES.map((i) => [`/industries/${i.key}/`, 0.8] as [string, number]),
    ["/projects/", 0.7],
    ["/certifications/", 0.6],
    ["/csr/", 0.6],
    ["/faq/", 0.7],
    ["/contact/", 0.8],
    ["/privacy-policy/", 0.2],
    ["/terms-conditions/", 0.2],
  ];
  return paths.map(([p, priority]) => ({ url: SITE + p, lastModified: now, priority }));
}
