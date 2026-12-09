export const SITE = "https://ecs.com.ng";

export const COMPANY = {
  name: "ECS Group",
  legalName: "Emel Corporate Solutions Limited",
  founded: "2009",
  street: "1, Cowbell Way, Isolo Industrial Estate",
  locality: "Isolo",
  region: "Lagos",
  country: "NG",
  phone: "+234 912 345 6700",
  tel: "+2349123456700",
  email: "b2b@ecs.com.ng",
  social: {
    facebook: "https://www.facebook.com/Emelcorporate/",
    linkedin: "https://www.linkedin.com/company/emel-group",
  },
};

export type BusinessKey = "fers" | "eps-nigeria" | "foodpack-solutions" | "creative-branding-solutions";

export interface Business {
  key: BusinessKey;
  name: string;
  full: string;
  former: string;
  since: string;
  url: string;
  domain: string;
  accent: string;
  /** The accent darkened to pass WCAG AA as text on white and paper. */
  ink: string;
  image: string;
  tel: string;
  email: string;
  short: string;
  lede: string;
  points: string[];
  links: { label: string; href: string }[];
  gallery?: { image: string; label: string; href: string }[];
}

export const BUSINESSES: Business[] = [
  {
    key: "fers",
    name: "FERS",
    full: "Food Equipment & Refrigeration Solutions",
    former: "ECS Retail",
    since: "2015",
    url: "https://fers.com.ng/",
    domain: "fers.com.ng",
    accent: "#0b7fab",
    ink: "#0a78a2",
    image: "fers",
    tel: "+234 912 345 6700",
    email: "info@fers.com.ng",
    short: "Supermarket shelving, refrigeration, commercial kitchens and bakery equipment.",
    lede: "FERS fits out supermarkets, restaurants, hotels and bakeries across Nigeria, from the first floor plan to installation and after-sales service.",
    points: [
      "Supermarket shelving, checkout counters and display chillers",
      "Commercial kitchen and bakery equipment, cold rooms and blast chillers",
      "Rent-to-own plans, a service centre and spare parts",
      "Over fifty retail stores and eateries furnished since 2015",
    ],
    links: [
      { label: "Supermarket solutions", href: "https://fers.com.ng/supermarket-solutions.php" },
      { label: "Cold rooms and cold storage", href: "https://fers.com.ng/cold-storage.php" },
      { label: "Kitchen solutions", href: "https://fers.com.ng/kitchen-solutions.php" },
      { label: "Bakery solutions", href: "https://fers.com.ng/bakery-solutions.php" },
      { label: "Rent-to-own equipment", href: "https://fers.com.ng/rent-to-own.php" },
      { label: "Service centre", href: "https://fers.com.ng/service-center.php" },
    ],
  },
  {
    key: "eps-nigeria",
    name: "EPS Nigeria",
    full: "Emel Project Solutions",
    former: "ECS Warehousing",
    since: "2009",
    url: "https://epsnigeria.com.ng/",
    domain: "epsnigeria.com.ng",
    accent: "#d9601a",
    ink: "#b8500f",
    image: "eps",
    tel: "+234 916 353 7258",
    email: "info@epsnigeria.com.ng",
    short: "Warehouse racking, shelving and mezzanine floors as the SSI SCHÄFER partner in Nigeria.",
    lede: "EPS Nigeria plans, supplies, installs and inspects warehouse storage. It is the exclusive SSI SCHÄFER partner in Nigeria, with more than 500 projects across all 36 states.",
    points: [
      "Selective, drive-in, shuttle and cantilever pallet racking",
      "Shelving, multi-tier systems and mezzanine floors",
      "SEMA-certified rack inspection, maintenance and repairs",
      "Space planning with site surveys and AutoCAD layouts",
    ],
    links: [
      { label: "Pallet racking", href: "https://epsnigeria.com.ng/products.html#racking" },
      { label: "Drive-in and shuttle racking", href: "https://epsnigeria.com.ng/products.html#high-density" },
      { label: "Shelving and multi-tier", href: "https://epsnigeria.com.ng/products.html#shelving" },
      { label: "Mezzanine floors", href: "https://epsnigeria.com.ng/products.html#mezzanine" },
      { label: "Rack inspection (SEMA)", href: "https://epsnigeria.com.ng/services.html#rack-inspection" },
      { label: "Projects", href: "https://epsnigeria.com.ng/projects.html" },
    ],
  },
  {
    key: "foodpack-solutions",
    name: "Foodpack Solutions",
    full: "Foodpack Solutions",
    former: "ECS Foodpack",
    since: "2019",
    url: "https://foodpacksolutions.com.ng/",
    domain: "foodpacksolutions.com.ng",
    accent: "#2f8a45",
    ink: "#2b7f40",
    image: "foodpack",
    tel: "+234 902 824 1296",
    email: "info@foodpacksolutions.com.ng",
    short: "Paper cups, food boxes and custom printed packaging, made in Lagos.",
    lede: "Foodpack Solutions manufactures paper cups and paper food packaging in Lagos, running round the clock to supply quick-service restaurants, ice cream brands and FMCG companies.",
    points: [
      "Hot and cold drink cups, ice cream cups and lids",
      "Burger boxes, meal boxes, pizza boxes, paper bags and shawarma packs",
      "Custom printing, from plastic-to-paper switches to new pack designs",
      "Food-grade board (FDA 21 CFR 176.170) and FSSC 22000 quality systems",
    ],
    links: [
      { label: "All products", href: "https://foodpacksolutions.com.ng/products.php" },
      { label: "Coffee and drink cups", href: "https://foodpacksolutions.com.ng/products.php?category=coffee-cups" },
      { label: "Ice cream cups", href: "https://foodpacksolutions.com.ng/products.php?category=ice-cream-cups" },
      { label: "Meal and burger boxes", href: "https://foodpacksolutions.com.ng/products.php?category=meal-boxes" },
      { label: "Custom packaging", href: "https://foodpacksolutions.com.ng/customize.php" },
      { label: "Packaging FAQs", href: "https://foodpacksolutions.com.ng/faqs.php" },
    ],
    gallery: [
      { image: "foodpack-burger", label: "Burger boxes", href: "https://foodpacksolutions.com.ng/products.php?category=burger-boxes" },
      { image: "foodpack-coffee", label: "Coffee cups", href: "https://foodpacksolutions.com.ng/products.php?category=coffee-cups" },
      { image: "foodpack-ice", label: "Ice cream cups", href: "https://foodpacksolutions.com.ng/products.php?category=ice-cream-cups" },
      { image: "foodpack-paper", label: "Paper bags", href: "https://foodpacksolutions.com.ng/products.php?category=paper-bags" },
    ],
  },
  {
    key: "creative-branding-solutions",
    name: "Creative Branding Solutions",
    full: "Creative Branding Solutions",
    former: "ECS Promo",
    since: "2009",
    url: "https://creativebrandingsolutions.com.ng/",
    domain: "creativebrandingsolutions.com.ng",
    accent: "#b0236f",
    ink: "#b0236f",
    image: "cbs",
    tel: "+234 806 000 1122",
    email: "hello@creativebrandingsolutions.com.ng",
    short: "Promotions, POSM, print and corporate gifting for brands.",
    lede: "CBS runs promotional campaigns, point-of-sale materials, print and corporate gifts as one integrated service, backed by an in-house printing unit and global sourcing.",
    points: [
      "End-user, retail and institutional promotions",
      "POSM, signage, large-format print and vehicle branding",
      "Corporate gifts and branded merchandise",
      "Campaigns delivered for Nestlé, Unilever, Cadbury, Diageo, P&G and Promasidor",
    ],
    links: [
      { label: "Services", href: "https://creativebrandingsolutions.com.ng/services.html" },
      { label: "Portfolio", href: "https://creativebrandingsolutions.com.ng/portfolio.html" },
      { label: "About CBS", href: "https://creativebrandingsolutions.com.ng/about.html" },
      { label: "Request a quote", href: "https://creativebrandingsolutions.com.ng/contact.html" },
    ],
  },
];

export const byKey = (k: BusinessKey) => BUSINESSES.find((b) => b.key === k)!;

export interface Industry {
  key: string;
  name: string;
  image: string;
  intro: string;
  rows: { business: BusinessKey; text: string; href: string }[];
}

export const INDUSTRIES: Industry[] = [
  {
    key: "supermarkets-retail",
    name: "Supermarkets and retail",
    image: "industry-retail",
    intro: "A new or refurbished store needs shelving, chillers, a back-of-house store, packaging and in-store branding. ECS Group covers all of it with one point of contact.",
    rows: [
      { business: "fers", text: "Shelving, checkout counters, display chillers, island freezers and cold rooms", href: "https://fers.com.ng/supermarket-solutions.php" },
      { business: "eps-nigeria", text: "Back-of-house racking and shelving for stockrooms and distribution centres", href: "https://epsnigeria.com.ng/products.html#shelving" },
      { business: "foodpack-solutions", text: "Bakery, deli and coffee-counter packaging", href: "https://foodpacksolutions.com.ng/products.php" },
      { business: "creative-branding-solutions", text: "Aisle signage, POSM and retailer promotions", href: "https://creativebrandingsolutions.com.ng/services.html" },
    ],
  },
  {
    key: "bakeries-qsr",
    name: "Bakeries and quick-service restaurants",
    image: "industry-bakery-qsr",
    intro: "Bakeries and QSRs need dependable ovens and cold storage, packaging that holds up to delivery, and branding that customers remember.",
    rows: [
      { business: "fers", text: "Rotary ovens, spiral mixers, dough dividers, combi ovens, fryers and cold rooms", href: "https://fers.com.ng/bakery-solutions.php" },
      { business: "foodpack-solutions", text: "Drink cups, ice cream cups, burger and meal boxes, pizza boxes and paper bags", href: "https://foodpacksolutions.com.ng/products.php" },
      { business: "creative-branding-solutions", text: "Branded packaging artwork, menu boards and staff merchandise", href: "https://creativebrandingsolutions.com.ng/services.html" },
      { business: "eps-nigeria", text: "Dry-store shelving and racking for central kitchens", href: "https://epsnigeria.com.ng/products.html#shelving" },
    ],
  },
  {
    key: "warehouses-manufacturing",
    name: "Warehouses and manufacturing",
    image: "industry-warehouse",
    intro: "Factories and distributors need more pallet positions, safe racks and cold-chain capacity without moving building.",
    rows: [
      { business: "eps-nigeria", text: "Pallet, drive-in, shuttle and cantilever racking, mezzanines and SEMA rack inspection", href: "https://epsnigeria.com.ng/" },
      { business: "fers", text: "Walk-in cold rooms and blast chillers for perishable stock", href: "https://fers.com.ng/cold-room-lagos.php" },
      { business: "creative-branding-solutions", text: "Safety signage, wayfinding and site branding", href: "https://creativebrandingsolutions.com.ng/services.html" },
      { business: "foodpack-solutions", text: "Food-grade paper packaging for food and beverage producers", href: "https://foodpacksolutions.com.ng/customize.php" },
    ],
  },
  {
    key: "fmcg-brands",
    name: "FMCG brands",
    image: "industry-fmcg",
    intro: "FMCG brands need promotions that move stock, sampling that gets products into hands, and storage that keeps distribution running.",
    rows: [
      { business: "creative-branding-solutions", text: "Consumer, retailer and institutional promotions, gifting and POSM", href: "https://creativebrandingsolutions.com.ng/" },
      { business: "foodpack-solutions", text: "Sampling cups and custom printed packaging for launches", href: "https://foodpacksolutions.com.ng/customize.php" },
      { business: "eps-nigeria", text: "Racking for distribution warehouses and depots", href: "https://epsnigeria.com.ng/products.html#racking" },
      { business: "fers", text: "Display chillers and freezers placed in retail outlets", href: "https://fers.com.ng/cold-storage.php" },
    ],
  },
];

export const TESTIMONIALS: { quote: string; who: string; business: BusinessKey }[] = [
  { quote: "We worked with ECS Retail for our entire bakery installation, from the design to the delivery. We have been very pleased with how easy they are to work with and how responsive their team has been. We would recommend them to anyone looking into new bakery equipment and setup.", who: "Justrite Stores, Lagos", business: "fers" },
  { quote: "Working with ECS Warehousing was seamless. They are a professional team of people that are committed to quality and on-time delivery. It is rare to find such quality in a service provider, especially in our industry. Before we found ECS Warehousing, we were working with several other providers that couldn't deliver what they promised or made promises they couldn't keep. ECS Warehousing has given us less worries.", who: "DAG Industries (Bajaj), Lagos", business: "eps-nigeria" },
  { quote: "We are highly impressed not only by the quality of your production but also the production facility. We in the ministry pledge our commitment to always help you to meet your aspirations.", who: "Onuorah C. Francis, Deputy Director, Federal Ministry of Industry, Trade and Investment", business: "foodpack-solutions" },
  { quote: "Working with ECS Warehousing was an excellent customer experience. The team of professionals are very knowledgeable and committed to delivering on time, as per agreed quality and within budget.", who: "Cummins West Africa, Lagos", business: "eps-nigeria" },
  { quote: "We chose ECS Retail because they were the most professional company and the best in helping us design a unique shelving and refrigeration solution for our stores.", who: "Market Square, Lagos", business: "fers" },
  { quote: "The ECS team, from the sales to installation professionals, did an excellent job. The delivery and installation timelines of our project were fast.", who: "May and Baker Nigeria Plc, Lagos", business: "eps-nigeria" },
  { quote: "We work with ECS Retail for all our stores and we are always very happy with the service that we receive from them.", who: "Jendol Supermarket, Lagos", business: "fers" },
];

export const CLIENTS = ["Kellogg's", "Nestlé", "KFC", "Cold Stone Creamery", "CFAO Group", "Cummins West Africa", "May and Baker", "DAG Industries", "Unilever", "Diageo", "Jendol", "Justrite", "Hartleys", "Promasidor"];

export const FAQ: { q: string; a: string }[] = [
  { q: "What is ECS Group?", a: "ECS Group is the trading name of Emel Corporate Solutions Limited, a Lagos company founded in 2009. It is the parent of four B2B businesses: FERS (retail, kitchen and refrigeration equipment), EPS Nigeria (warehouse racking), Foodpack Solutions (paper food packaging) and Creative Branding Solutions (promotions and branding)." },
  { q: "What happened to ECS Retail, ECS Warehousing, ECS Foodpack and ECS Promo?", a: "They are the same businesses under new names. ECS Retail is now FERS, ECS Warehousing is now EPS Nigeria (Emel Project Solutions), ECS Foodpack is now Foodpack Solutions and ECS Promo is now Creative Branding Solutions. Each has its own website, and all four remain part of ECS Group." },
  { q: "Who supplies warehouse racking in Nigeria?", a: "EPS Nigeria, part of ECS Group, is the exclusive SSI SCHÄFER partner in Nigeria. It supplies and installs pallet, drive-in, shuttle and cantilever racking, shelving and mezzanine floors, and carries out SEMA-certified rack inspections in all 36 states." },
  { q: "Who supplies supermarket shelving and cold rooms in Lagos?", a: "FERS, part of ECS Group, supplies supermarket shelving, checkout counters, display chillers, freezers and walk-in cold rooms, and has furnished over fifty retail stores and eateries since 2015. It also offers rent-to-own plans." },
  { q: "Where can I buy paper cups and food packaging made in Nigeria?", a: "Foodpack Solutions, part of ECS Group, manufactures paper cups, ice cream cups, burger boxes, meal boxes and pizza boxes at its Lagos facility, with custom printing for brands. Orders are placed at foodpacksolutions.com.ng." },
  { q: "Who runs corporate promotions and branded gifts in Nigeria?", a: "Creative Branding Solutions, formerly ECS Promo, has run end-user, retail and institutional promotions since 2009 for brands including Nestlé, Unilever, Cadbury, Diageo, Procter & Gamble and Promasidor." },
  { q: "Does ECS Group work outside Lagos?", a: "Yes. ECS Group's businesses serve clients across Nigeria; EPS Nigeria alone has completed more than 500 projects in all 36 states, and the group has served clients in Côte d'Ivoire and Cameroon." },
  { q: "Can one supplier fit out a whole supermarket or restaurant?", a: "Yes. Through its four businesses ECS Group can supply the shelving, refrigeration and kitchen equipment (FERS), back-of-house racking (EPS Nigeria), packaging (Foodpack Solutions) and in-store branding (CBS) for one project. Contact the group at b2b@ecs.com.ng and the right teams will respond." },
  { q: "Where is ECS Group based?", a: "ECS Group's registered office is at 1, Cowbell Way, Isolo Industrial Estate, Isolo, Lagos, Nigeria." },
  { q: "What is the Mulchand Emel Asnani Foundation?", a: "It is ECS Group's community foundation, created in April 2022 to honour the company's original CEO. It supports Ijora Oloye Nursery and Primary School in Lagos, which has over 1,000 pupils, with monthly donations of school supplies." },
];

export const STATS = [
  { value: "2009", label: "Founded in Lagos" },
  { value: "4", label: "Specialist businesses" },
  { value: "1,000+", label: "Customers served" },
  { value: "500+", label: "Warehouse projects" },
  { value: "36", label: "States reached" },
];

export const NAV = [
  { label: "About", href: "/about/" },
  { label: "Businesses", href: "/businesses/" },
  { label: "Industries", href: "/industries/" },
  { label: "Projects", href: "/projects/" },
  { label: "CSR", href: "/csr/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
];
