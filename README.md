# ecs.com.ng rebuild

Static rebuild of the ECS Group main website (Emel Corporate Solutions Limited) by Analaize Limited, per the December 2026 proposal. Same domain; no WordPress, no database, no plugins.

## What is here

| Path | What it is |
| --- | --- |
| `site/` | The built website. Upload the contents of this folder to `public_html` on cPanel. |
| `build/` | The generator. Page copy and business data live in `build/content.py`; the 149-URL redirect map lives in `build/redirects.py`. |
| `docs/redirect-map.csv` | Sign-off sheet for ECS: every URL from the 8 Dec 2026 crawl, its destination and status code. |

Rebuild after any copy change:

```sh
./build/build.sh .
```

Requires Python 3 only.

## Pages (20 indexable)

Home, About, Leadership, Businesses (hub + FERS, EPS Nigeria, Foodpack Solutions, Creative Branding Solutions), Industries (hub + supermarkets and retail, bakeries and QSRs, warehouses and manufacturing, FMCG brands), Projects, Certifications and partners, CSR and foundation, FAQ, Contact, Privacy Policy, Terms. Plus 404 and 410 pages.

## SEO, AEO and GEO built in

- One H1 per page, unique titles and descriptions, canonical tags, Open Graph tags.
- JSON-LD on every page: ECS Group `Organization` with the four businesses as `subOrganization` (former names as `alternateName`), `WebPage`, `BreadcrumbList`; `FAQPage` on home and FAQ; each business page declares its `parentOrganization`.
- `llms.txt` and `llms-full.txt`; `robots.txt` that allows search and AI crawlers; `sitemap.xml`.
- `.htaccess`: HTTPS + bare domain, 129 page-level 301s, 17 x 410 Gone for junk pages, old WordPress sitemaps 301 to the new one, gzip, caching and security headers.
- Former names (ECS Retail, ECS Warehousing, ECS Foodpack, ECS Promo) appear on the site so old-name searches land on the new brands.

## Before launch

1. **Images**: add WebP files to `images/` (not `site/`, which the build wipes); alt text goes in `images/alt-text.json`. 10 of 24 are in; using the names in the image prompt doc. Pages show tinted blocks until then.
2. **Logo**: copy the official logo to `site/assets/logo.png` (schema points to it); the header uses an SVG wordmark.
3. **ECS to confirm**: registered address (old site says 1, Cowbell Way; FERS, EPS and Foodpack say 1 Limca Way), CBS phone number, leadership names and bios, current certificates, LinkedIn page.
4. **Analytics**: add the GA4 tag once ECS provides the property ID.
5. **Redirects**: ECS signs off `docs/redirect-map.csv`; after deploy, test every row returns one hop to the right destination.
6. **Verticals**: add "Part of ECS Group" footer links and `parentOrganization` pointing to `https://ecs.com.ng/#org` on all four vertical sites.
