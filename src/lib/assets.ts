// Real photos and logos taken from the FERS, EPS Nigeria and Foodpack website projects.
import type { BusinessKey } from "./content";

export const BIZ_LOGO: Partial<Record<BusinessKey, { src: string; onDark?: boolean }>> = {
  fers: { src: "/assets/logos/fers.webp" },
  "eps-nigeria": { src: "/assets/logos/eps-nigeria.webp" },
  "foodpack-solutions": { src: "/assets/logos/foodpack-solutions-white.webp", onDark: true },
  "creative-branding-solutions": { src: "/assets/logos/creative-branding-solutions.webp" },
};

// Galleries shot in portrait (CBS studio photos) use a 3:4 grid.
export const PORTRAIT_GALLERY: BusinessKey[] = ["creative-branding-solutions"];

// Brands named as authorised-distributor or exclusive partners on fers.com.ng and epsnigeria.com.ng.
export const PARTNER_LOGOS: { name: string; src: string; business: BusinessKey }[] = (
  [
  { name: "SSI SCHÄFER", src: "ssi-schaefer", business: "eps-nigeria" },
  { name: "Moretti Forni", src: "p-moretti-forni", business: "fers" },
  { name: "Bartech", src: "p-bartech", business: "fers" },
  { name: "Sirman", src: "p-sirman", business: "fers" },
  { name: "Waring", src: "p-waring", business: "fers" },
  { name: "HDS", src: "p-hds", business: "fers" },
  { name: "Eco Cold", src: "p-eco-cold", business: "fers" },
  { name: "Valmar", src: "p-valmar", business: "fers" },
  { name: "Arcaboa", src: "p-arcaboa", business: "fers" },
    { name: "CB Equipment", src: "p-cb", business: "fers" },
  ] as { name: string; src: string; business: BusinessKey }[]
).map((p) => ({ ...p, src: `/assets/logos/${p.src}.webp` }));

// Client logos as shown on epsnigeria.com.ng/clients.html.
export const CLIENT_LOGOS: { name: string; src: string }[] = [
  ["Dangote", "dangote"], ["Nestlé", "nestle"], ["Nigerian Breweries", "nigerian-breweries"], ["Julius Berger", "julius-berger"],
  ["GTBank", "gtbank"], ["Access Bank", "access-bank"], ["Cummins", "cummins"], ["Promasidor", "promasidor"], ["BIC", "bic"],
  ["NAFDAC", "nafdac"], ["May & Baker", "may-baker"], ["Emzor", "emzor"], ["Krispy Kreme", "krispy-kreme"], ["Chi", "chi"],
  ["Shalina", "shalina"], ["SKG Pharma", "skg-pharma"], ["Ayoola Foods", "ayoola-foods"], ["Frozera", "frozera"],
  ["Worldwide Healthcare", "worldwide-healthcare"], ["Vic Plastics", "vic-plastics"], ["Multichem", "multichem"],
  ["Deekay Group", "deekay-group-of-companies"], ["Craneburg Construction", "craneburg-construction"], ["Hello Products", "hello-products"],
].map(([name, f]) => ({ name, src: `/assets/logos/clients/${f}.webp` }));

export const GALLERY: Partial<Record<BusinessKey, { image: string; caption: string }[]>> = {
  "eps-nigeria": [
    { image: "eps-g1", caption: "Heavy-duty pallet racking" },
    { image: "eps-g2", caption: "Shuttle racking" },
    { image: "eps-g3", caption: "Cantilever racking" },
    { image: "eps-g4", caption: "Mezzanine floor" },
    { image: "eps-g5", caption: "SEMA rack inspection" },
    { image: "eps-g6", caption: "Installation crew at work" },
  ],
  fers: [
    { image: "fers-g1", caption: "Supermarket fit-out" },
    { image: "fers-g2", caption: "Commercial kitchen" },
    { image: "fers-g3", caption: "Bakery and café" },
    { image: "fers-g4", caption: "Walk-in cold room" },
    { image: "fers-g5", caption: "Kitchen service team" },
    { image: "fers-g6", caption: "Cold room commissioning" },
  ],
  "foodpack-solutions": [
    { image: "foodpack-g1", caption: "The Foodpack range" },
    { image: "foodpack-g2", caption: "Meal boxes" },
    { image: "foodpack-g3", caption: "Popcorn packs" },
    { image: "foodpack-g4", caption: "Coffee cups" },
    { image: "foodpack-g5", caption: "Ice cream cups" },
    { image: "foodpack-g6", caption: "Kraft paper bags" },
  ],
  "creative-branding-solutions": [
    { image: "cbs-g1", caption: "Counter display unit" },
    { image: "cbs-g2", caption: "Printed standee cut-outs" },
    { image: "cbs-g3", caption: "Shelf pennant signs" },
    { image: "cbs-g4", caption: "Branded market umbrella" },
    { image: "cbs-g5", caption: "Branded laptop bag" },
    { image: "cbs-g6", caption: "Promotional T-shirt and uniform" },
  ],
};

export const WORK: { image: string; caption: string; business: BusinessKey; span: string }[] = [
  { image: "work-mezzanine", caption: "Mezzanine and multi-tier racking", business: "eps-nigeria", span: "md:col-span-2" },
  { image: "work-deck-oven", caption: "Deck ovens for a bakery café", business: "fers", span: "md:row-span-2" },
  { image: "work-packaging", caption: "Printed food packaging", business: "foodpack-solutions", span: "" },
  { image: "work-install", caption: "Racking installation crew", business: "eps-nigeria", span: "" },
  { image: "work-coldroom", caption: "Cold room commissioning", business: "fers", span: "" },
  { image: "work-forklift", caption: "Racking built around your forklifts", business: "eps-nigeria", span: "md:row-span-2" },
  { image: "work-supermarket", caption: "Supermarket chillers and shelving", business: "fers", span: "md:col-span-2" },
  { image: "work-pos", caption: "Counter display boards (POSM)", business: "creative-branding-solutions", span: "" },
];

export const CASES: { image: string; client: string; place: string; work: string; date: string; business: BusinessKey }[] = [
  { image: "project-west-african-cubes", client: "West African Cubes", place: "Shagamu, Ogun", work: "Heavy-duty racking and a shuttle racking system.", date: "Feb to Apr 2023", business: "eps-nigeria" },
  { image: "project-dag-industries", client: "DAG Industries", place: "Shagamu, Ogun", work: "Heavy-duty racking with a multi-tier platform and stairs.", date: "Feb to Apr 2023", business: "eps-nigeria" },
  { image: "project-cold-store", client: "Cold-store warehouse", place: "Nigeria", work: "Warehouse racking for a cold-store distribution facility.", date: "EPS Nigeria installation", business: "eps-nigeria" },
];

// Client logos shown on fers.com.ng.
export const FERS_CLIENT_LOGOS: { name: string; src: string }[] = [
  ["Kilimanjaro", "fers-kilimanjaro"], ["Hartleys", "fers-hartleys"], ["TotalEnergies", "fers-totalenergies"], ["Black Bell", "fers-black-bell"],
  ["Market Square", "fers-market-square"], ["Bokku!", "fers-bokku"], ["Cold Stone Creamery", "fers-cold-stone-creamery"], ["Jendol", "fers-jendol"],
  ["Genesis", "fers-genesis"], ["Justrite", "fers-justrite"], ["Cilantro", "fers-cilantro"], ["Eat 'N' Go", "fers-eat-n-go"],
  ["Chicken Republic", "fers-chicken-republic"], ["Ojájá More", "fers-oj-j-more"], ["Karma", "fers-karma"], ["7Up", "fers-7up"],
  ["Goodies", "fers-goodies"], ["Annie", "fers-annie"], ["SPAR", "fers-spar"], ["Shoprite", "fers-shoprite"], ["KFC", "fers-kfc"],
  ["Hard Rock Cafe", "fers-hard-rock-cafe"], ["Hypercity", "fers-hypercity"], ["Blenco", "fers-blenco"], ["Dodo Pizza", "fers-dodo-pizza"],
  ["Everyday", "fers-everyday"], ["Roban Stores", "fers-roban-stores"], ["Prime Mart", "fers-prime-mart"], ["Hallmark", "fers-hallmark"],
  ["Costcutter", "fers-costcutter"],
].map(([name, f]) => ({ name, src: `/assets/logos/clients/${f}.webp` }));

/** Client logos per business; a name without a file renders as a wordmark tile. */
export const BUSINESS_CLIENTS: Partial<Record<BusinessKey, { name: string; src?: string }[]>> = {
  fers: FERS_CLIENT_LOGOS,
  "eps-nigeria": CLIENT_LOGOS,
  "creative-branding-solutions": [
    { name: "Nestlé", src: "/assets/logos/clients/nestle.webp" },
    { name: "Unilever" },
    { name: "Cadbury", src: "/assets/logos/clients/cadbury.webp" },
    { name: "Diageo" },
    { name: "Procter & Gamble" },
    { name: "Promasidor", src: "/assets/logos/clients/promasidor.webp" },
    { name: "Pepsi", src: "/assets/logos/clients/pepsi.webp" },
  ],
};

const ALL_LOGOS = [
  ...FERS_CLIENT_LOGOS,
  ...CLIENT_LOGOS,
  { name: "Cadbury", src: "/assets/logos/clients/cadbury.webp" },
  { name: "Pepsi", src: "/assets/logos/clients/pepsi.webp" },
  { name: "Cummins West Africa", src: "/assets/logos/clients/cummins.webp" },
  { name: "May and Baker", src: "/assets/logos/clients/may-baker.webp" },
  { name: "SKG Pharma", src: "/assets/logos/clients/skg-pharma.webp" },
  { name: "Kellogg", src: "/assets/logos/clients/kelloggs.webp" },
  { name: "Pinkberry", src: "/assets/logos/clients/pinkberry.webp" },
];
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " ").trim();

/** Logo for a client named in running text, such as "Hartleys Supermarket, Lagos". */
export function logoFor(name: string) {
  const n = norm(name);
  return ALL_LOGOS.find((l) => n.startsWith(norm(l.name)))?.src;
}
