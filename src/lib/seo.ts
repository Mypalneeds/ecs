import type { Metadata } from "next";
import { BUSINESSES, COMPANY, SITE } from "./content";

export function pageMeta(path: string, title: string, description: string, opts: { noindex?: boolean } = {}): Metadata {
  const url = SITE + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { type: "website", siteName: "ECS Group", title, description, url, locale: "en_NG", images: [{ url: SITE + "/assets/img/og-default.webp", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const ORG = {
  "@type": "Organization",
  "@id": SITE + "/#org",
  name: "ECS Group",
  legalName: COMPANY.legalName,
  alternateName: ["ECS", "Emel Corporate Solutions", "Emel Group"],
  url: SITE + "/",
  logo: SITE + "/assets/logo.png",
  foundingDate: COMPANY.founded,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: { "@type": "PostalAddress", streetAddress: COMPANY.street, addressLocality: COMPANY.locality, addressRegion: COMPANY.region, addressCountry: COMPANY.country },
  areaServed: { "@type": "Country", name: "Nigeria" },
  sameAs: [COMPANY.social.facebook, COMPANY.social.linkedin],
  contactPoint: [{ "@type": "ContactPoint", telephone: COMPANY.phone, email: COMPANY.email, contactType: "sales", areaServed: "NG", availableLanguage: "English" }],
  subOrganization: BUSINESSES.map((b) => ({
    "@type": "Organization",
    "@id": b.url + "#org",
    name: b.key === "fers" ? `${b.full} (FERS)` : b.full,
    alternateName: b.key === "fers" ? ["FERS", b.former] : [b.name, b.former],
    url: b.url,
  })),
};

export function graph(path: string, name: string, description: string, crumbs: [string, string][] = [], extra: object[] = []) {
  const url = SITE + path;
  const g: object[] = [
    ORG,
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "ECS Group", publisher: { "@id": SITE + "/#org" }, inLanguage: "en-NG" },
    { "@type": "WebPage", "@id": url + "#page", url, name, description, isPartOf: { "@id": SITE + "/#site" }, about: { "@id": SITE + "/#org" }, inLanguage: "en-NG" },
  ];
  if (crumbs.length)
    g.push({
      "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"] as [string, string], ...crumbs].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })),
    });
  return { "@context": "https://schema.org", "@graph": [...g, ...extra] };
}

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
