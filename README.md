# ecs.com.ng

The ECS Group main website (Emel Corporate Solutions Limited), rebuilt by Analaize Limited. Next.js, React, TypeScript and Tailwind CSS, exported as static HTML. No database, no CMS, no plugins.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), `output: "export"` |
| UI | React 19, TypeScript (strict), Tailwind CSS 4 |
| Type | Inter (self-hosted via Fontsource, no Google request) |
| Hosting | Netlify preview (`netlify.toml`); `out/` also uploads to cPanel as plain files |

## Work on it

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to out/
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/lib/content.ts` | All copy and data: businesses, industries, FAQ, testimonials, contacts. Edit here first. |
| `src/lib/seo.ts` | Page metadata and JSON-LD (Organization with four subOrganizations, WebPage, BreadcrumbList, FAQPage). |
| `src/app/` | One folder per page. Business and industry pages are generated from `content.ts`. |
| `src/components/` | Header, footer, page header, image, CTA, FAQ and small UI parts. |
| `public/assets/img/` | WebP images. Missing ones render as a neutral placeholder until supplied. Alt text: `data/alt-text.json`. |
| `data/redirects.json` | Every URL from the 8 Dec 2026 crawl (149) and its destination. `npm run build` turns it into `_redirects` (Netlify) and `.htaccess` (Apache). |
| `docs/redirect-map.csv` | The same map as a sign-off sheet for ECS. |

## Before launch

1. Images still needed: Foodpack card and header, four industry images, two project images, leadership, certifications, CSR and contact headers (see the image prompt doc). Use real ECS photos where the doc says so.
2. ECS to confirm: registered address (old site says 1, Cowbell Way; FERS, EPS and Foodpack say 1 Limca Way), CBS phone number, leadership names and bios, current certificates, LinkedIn page.
3. Add the GA4 tag once ECS provides the property ID.
4. ECS signs off `docs/redirect-map.csv`; after go-live, test every row returns one hop to its destination.
5. Add "Part of ECS Group" footer links and `parentOrganization` → `https://ecs.com.ng/#org` on all four vertical sites.
