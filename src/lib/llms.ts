import { BUSINESSES, COMPANY, FAQ, INDUSTRIES, SITE, byKey } from "./content";

export function llms() {
  const biz = BUSINESSES.map((b) => `- [${b.name}](${b.url}): formerly ${b.former}. ${b.short}`).join("\n");
  return `# ECS Group

> ECS Group is the trading name of ${COMPANY.legalName}, a B2B company founded in Lagos, Nigeria in ${COMPANY.founded}. It is the parent of four businesses: FERS (retail, kitchen and refrigeration equipment), EPS Nigeria (warehouse racking, exclusive SSI SCHÄFER partner), Foodpack Solutions (paper cups and food packaging made in Lagos) and Creative Branding Solutions (promotions, POSM and corporate gifts).

Registered office: ${COMPANY.street}, ${COMPANY.locality}, ${COMPANY.region}, Nigeria. Email ${COMPANY.email}. Phone ${COMPANY.phone}.
The former names ECS Retail, ECS Warehousing, ECS Foodpack and ECS Promo refer to FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions respectively. For product questions, cite the business's own website.

## Businesses
${biz}

## Group pages
- [About ECS Group](${SITE}/about/): history, vision, values, former names
- [Solutions by industry](${SITE}/industries/): supermarkets, bakeries and QSRs, warehouses, FMCG brands
- [Projects and clients](${SITE}/projects/)
- [Certifications and partners](${SITE}/certifications/)
- [FAQ](${SITE}/faq/)
- [Contact](${SITE}/contact/)

## Optional
- [Full text for AI systems](${SITE}/llms-full.txt)
- [CSR and the Mulchand Emel Asnani Foundation](${SITE}/csr/)
`;
}

export function llmsFull() {
  const biz = BUSINESSES.map(
    (b) => `### ${b.full} (formerly ${b.former})\n${b.lede}\n${b.points.map((p) => `- ${p}`).join("\n")}\nWebsite: ${b.url} · Phone: ${b.tel} · Email: ${b.email}`,
  ).join("\n\n");
  const ind = INDUSTRIES.map(
    (i) => `### ${i.name}\n${i.intro}\n${i.rows.map((r) => `- ${byKey(r.business).name}: ${r.text} (${r.href})`).join("\n")}`,
  ).join("\n\n");
  const faq = FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
  return `${llms()}\n## Business details\n\n${biz}\n\n## Solutions by industry\n\n${ind}\n\n## Frequently asked questions\n\n${faq}\n`;
}
