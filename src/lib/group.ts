// Detail gathered from the four business websites (crawled 8 Dec 2026).
// Figures are as each business publishes them; confirm with ECS before launch.
import type { BusinessKey } from "./content";

export interface Detail {
  tagline: string;
  stats: { value: string; label: string }[];
  services: { title: string; text: string; href: string }[];
  process?: { title: string; text: string }[];
  partners?: string[];
  clients?: string[];
  faqs: { q: string; a: string }[];
  reach: string;
  hours: string;
  whatsapp?: string;
  social: { label: string; href: string }[];
  articles?: { title: string; href: string; image?: string; topic?: string }[];
  standards?: string[];
}

export const DETAIL: Record<BusinessKey, Detail> = {
  fers: {
    tagline: "Setting up your supermarket, kitchen or cold room, done right.",
    stats: [
      { value: "150+", label: "Supermarkets fitted" },
      { value: "200+", label: "Restaurants and QSRs served" },
      { value: "130+", label: "Cold rooms installed" },
      { value: "50+", label: "Bakeries and cafés equipped" },
    ],
    services: [
      { title: "Supermarket fit-outs", text: "Gondola shelving, display chillers, island freezers, checkout counters and trolleys, planned around your floor.", href: "https://fers.com.ng/supermarket-solutions.php" },
      { title: "Cold rooms and cold storage", text: "Walk-in cold rooms, freezers and blast chillers for retail, food processing and logistics.", href: "https://fers.com.ng/cold-storage.php" },
      { title: "Commercial kitchens", text: "Gas ranges, fryers, combi ovens, grills and prep stations for restaurants, hotels and QSRs.", href: "https://fers.com.ng/kitchen-solutions.php" },
      { title: "Bakery and café", text: "Rotary ovens, spiral mixers, dough dividers, slicers and cake displays, including Bartech equipment.", href: "https://fers.com.ng/bakery-solutions.php" },
      { title: "Service centre", text: "Repairs, maintenance contracts and spare parts to keep downtime low after installation.", href: "https://fers.com.ng/service-center.php" },
      { title: "Rent-to-own", text: "Spread the cost over flexible monthly plans, typically 12 months, with approval in about 24 hours.", href: "https://fers.com.ng/rent-to-own.php" },
    ],
    process: [
      { title: "Free consultation", text: "We visit or call, understand the business and estimate a budget." },
      { title: "Layout and quote", text: "A floor plan and equipment list priced line by line." },
      { title: "Supply and install", text: "Delivery nationwide and installation by our technicians, with staff training." },
      { title: "After-care", text: "Manufacturer warranty plus FERS service, maintenance and spare parts." },
    ],
    partners: ["Moretti Forni", "Bartech", "Sirman", "Waring", "HDS", "Eco Cold", "Dupla", "Jettino", "Valmar", "Arcaboa", "CB Equipment"],
    clients: ["Kilimanjaro Restaurants", "Hartleys Supermarket", "Justrite Stores", "Jendol Supermarket", "Market Square"],
    faqs: [
      { q: "Does FERS deliver outside Lagos?", a: "Yes. FERS delivers nationwide and has extended service to Abuja, Port Harcourt and Kano." },
      { q: "How does rent-to-own work?", a: "You pay in monthly instalments, typically over 12 months, and own the equipment at the end. Approval usually takes about 24 hours and is subject to the bank's terms." },
    ],
    reach: "Lagos head office; service extended to Abuja, Port Harcourt and Kano; delivery to all 36 states",
    hours: "Mon to Sat, 8am to 6pm",
    whatsapp: "https://wa.me/2349123456700",
    social: [
      { label: "Instagram", href: "https://www.instagram.com/fers_nigeria" },
      { label: "Facebook", href: "https://www.facebook.com/FERSNigeria" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/foodequipmentandrefrigerationsolutions" },
    ],
    articles: [
      { title: "Bakery equipment in Nigeria: setup types, costs and suppliers", href: "https://fers.com.ng/blog/post.php?slug=bakery-equipment-nigeria-setup-types-costs-and-suppliers", image: "fers-g3", topic: "Bakery" },
      { title: "Walk-in cold rooms vs blast chillers", href: "https://fers.com.ng/blog/post.php?slug=walk-in-cold-rooms-vs-blast-chillers", image: "fers-g4", topic: "Cold storage" },
      { title: "Supermarket shelving buying guide for Nigeria", href: "https://fers.com.ng/blog/post.php?slug=supermarket-shelving-buying-guide-nigeria", image: "fers-g1", topic: "Retail" },
      { title: "Setting up a commercial kitchen in Lagos, step by step", href: "https://fers.com.ng/blog/post.php?slug=setting-up-a-commercial-kitchen-in-lagos-a-step-by-step-guide-with-kitchen-equipment-supplier-lagos", image: "extra-kitchen-equipment", topic: "Kitchens" },
    ],
  },
  "eps-nigeria": {
    tagline: "Warehouse racking that carries the load, designed around your pallets and forklifts.",
    stats: [
      { value: "500+", label: "Projects completed" },
      { value: "200+", label: "Clients" },
      { value: "36 + FCT", label: "States served" },
      { value: "24/7", label: "Team and emergency line" },
    ],
    services: [
      { title: "Pallet racking", text: "Selective, heavy-duty, double-deep and very narrow aisle racking from SSI SCHÄFER.", href: "https://epsnigeria.com.ng/products.html#racking" },
      { title: "Drive-in and shuttle racking", text: "High-density storage that fits more pallets in the same floor for high volumes of fewer products.", href: "https://epsnigeria.com.ng/products.html#high-density" },
      { title: "Cantilever racking", text: "Open-fronted arms for pipes, profiles, timber and steel sections.", href: "https://epsnigeria.com.ng/products.html#cantilever" },
      { title: "Shelving, multi-tier and mezzanines", text: "Add picking faces and floor area inside an existing building, with steel or concrete decking.", href: "https://epsnigeria.com.ng/products.html#mezzanine" },
      { title: "SEMA rack inspection", text: "Certified inspections of any racking, with photos, load notes and a prioritised repair list.", href: "https://epsnigeria.com.ng/services.html#rack-inspection" },
      { title: "Maintenance and installation", text: "Own installation crews, planned maintenance, repairs and spare parts.", href: "https://epsnigeria.com.ng/services.html#maintenance" },
    ],
    process: [
      { title: "Enquiry and brief", text: "Share storage needs, site location and deadline." },
      { title: "Free site visit", text: "An engineer measures the building and checks floor and access." },
      { title: "Design and layout", text: "Racking drawn around your pallets and forklifts, agreed with you." },
      { title: "Quotation", text: "A written, no-obligation quote for scope, materials and schedule." },
      { title: "Approval and order", text: "Drawing and quote approved; order placed and delivery planned." },
      { title: "Supply", text: "Racking from SSI SCHÄFER or the wider supplier network." },
      { title: "Delivery to site", text: "Materials delivered and staged safely, in any state." },
      { title: "Installation", text: "Crews install to the approved drawing with safety checks throughout." },
      { title: "Inspection and handover", text: "Tested, with load notices and documents provided." },
      { title: "After-sales support", text: "Planned inspections, maintenance and spare parts." },
    ],
    partners: ["SSI SCHÄFER (exclusive Nigerian partner)"],
    clients: ["Dangote", "Nestlé", "Nigerian Breweries", "Julius Berger", "GTBank", "Access Bank", "Cummins", "Promasidor", "BIC", "NAFDAC", "May & Baker", "Emzor", "DAG Industries", "CFAO Group"],
    faqs: [
      { q: "How much does warehouse racking cost in Nigeria?", a: "It is priced per project by pallet positions, beam load, height and steel grade. EPS prices after a free site visit." },
      { q: "How often should racks be inspected?", a: "At least once a year by a competent person, with weekly visual checks, and immediately after any forklift impact." },
      { q: "Can EPS inspect racks it did not install?", a: "Yes. SEMA-certified inspectors assess any pallet racking and issue a report with photos, load notes and a repair list." },
    ],
    reach: "Lagos head office; installation crews in all 36 states and the FCT",
    hours: "Open 24/7",
    whatsapp: "https://wa.me/2348164380620",
    social: [],
    standards: ["SSI SCHÄFER exclusive partner in Nigeria", "SEMA-certified rack inspection"],
  },
  "foodpack-solutions": {
    tagline: "Paper packaging for modern food businesses, made in Lagos.",
    stats: [
      { value: "1M+", label: "Units delivered monthly" },
      { value: "500+", label: "Food businesses served" },
      { value: "13", label: "Product categories" },
      { value: "FSSC 22000", label: "Food-safety certified" },
    ],
    services: [
      { title: "Cups", text: "Hot and cold drink cups from 4oz to 16oz, and ice cream cups from 4.5oz to 11oz, with lids.", href: "https://foodpacksolutions.com.ng/products.php?category=coffee-cups" },
      { title: "Food boxes", text: "Burger boxes, meal boxes and bowls, pizza boxes and shawarma packs.", href: "https://foodpacksolutions.com.ng/products.php?category=meal-boxes" },
      { title: "Bags and snacks", text: "Kraft paper bags with twisted handles and popcorn packs.", href: "https://foodpacksolutions.com.ng/products.php?category=paper-bags" },
      { title: "Plates, trays and cutlery", text: "Paper plates, takeaway plates, food trays, wooden cutlery and ice cream spoons.", href: "https://foodpacksolutions.com.ng/products.php" },
      { title: "Custom printed packaging", text: "Your brand printed in full colour, with digital mockups before production.", href: "https://foodpacksolutions.com.ng/customize.php" },
      { title: "Dealer network", text: "Authorised dealers in Lagos, Ibadan, Kano and Abuja for quick local stock.", href: "https://foodpacksolutions.com.ng/vendors.php" },
    ],
    process: [
      { title: "Pick your packaging", text: "Choose cups, boxes or bags from the range." },
      { title: "Share your brand", text: "Send your logo and artwork, or brief the design team." },
      { title: "Production", text: "Printed and formed in the certified Lagos factory." },
      { title: "Delivery", text: "Delivered in Lagos, with other states on quote." },
    ],
    clients: ["Quick-service restaurants", "Cafés and bakeries", "Ice cream brands", "Caterers and street-food vendors"],
    faqs: [
      { q: "What is the minimum order?", a: "Usually one carton for plain items. Custom-printed packaging has a higher minimum, confirmed with your quote." },
      { q: "Is the packaging food-safe?", a: "Yes. Products are made from food-grade materials in a factory certified to FSSC 22000 by Bureau Veritas, certificate valid to July 2028." },
    ],
    reach: "Lagos factory; dealers in Lagos, Ibadan, Kano and Abuja",
    hours: "Mon to Sat",
    whatsapp: "https://wa.me/2349028241296",
    social: [
      { label: "Instagram", href: "https://www.instagram.com/foodpack_solutions" },
      { label: "Facebook", href: "https://web.facebook.com/foodpacksolutionsng" },
    ],
    articles: [
      { title: "Custom food packaging in Nigeria", href: "https://foodpacksolutions.com.ng/blog/post.php?slug=custom-food-packaging-in-nigeria", image: "foodpack-g1", topic: "Custom print" },
      { title: "Takeaway packaging supplier in Nigeria: what to look for", href: "https://foodpacksolutions.com.ng/blog/post.php?slug=takeaway-packaging-supplier-in-nigeria-what-to-look-for", image: "extra-paper-packaging", topic: "Takeaway" },
      { title: "Paper cups supplier in Nigeria for food and beverage businesses", href: "https://foodpacksolutions.com.ng/blog/post.php?slug=paper-cups-supplier-in-nigeria-reliable-partner-for-food-and-beverage-businesses", image: "foodpack-g4", topic: "Cups" },
      { title: "Where to buy paper packaging for your food business in Lagos", href: "https://foodpacksolutions.com.ng/blog/post.php?slug=where-to-buy-paper-packaging-for-your-food-business-in-lagos", image: "foodpack-g6", topic: "Buying guide" },
    ],
    standards: ["FSSC 22000 (Bureau Veritas, cert. IND.25.12096/FS/U/1, valid to 7 July 2028)", "Food-grade board (FDA 21 CFR 176.170)"],
  },
  "creative-branding-solutions": {
    tagline: "The strategic partner behind Nigeria's most visible brands.",
    stats: [
      { value: "48 hrs", label: "Quotation turnaround" },
      { value: "200+", label: "Vehicle branding jobs" },
      { value: "90+", label: "Retail partners serviced" },
      { value: "3", label: "Offices: Lagos, Abuja, Port Harcourt" },
    ],
    services: [
      { title: "Commercial and marketing print", text: "Offset and digital print for brochures, catalogues, flyers, manuals and stationery.", href: "https://creativebrandingsolutions.com.ng/services.html#print" },
      { title: "Packaging and labels", text: "Custom boxes, cartons, folding cartons, sleeve wraps and adhesive labels.", href: "https://creativebrandingsolutions.com.ng/services.html#packaging" },
      { title: "Vehicle and environmental branding", text: "Fleet wraps, window graphics, wall murals and floor graphics, installed nationwide.", href: "https://creativebrandingsolutions.com.ng/services.html#vehicle" },
      { title: "Gifts and promotional branding", text: "Branded tech, drinkware, apparel and executive gift sets.", href: "https://creativebrandingsolutions.com.ng/services.html#gifts" },
      { title: "Office and workspace branding", text: "Wall graphics, 3D signage, glass frosting and wayfinding.", href: "https://creativebrandingsolutions.com.ng/services.html#office" },
      { title: "Promotions and POSM", text: "End-user, retail and institutional promotions, shelf displays and activations.", href: "https://creativebrandingsolutions.com.ng/portfolio.html" },
    ],
    process: [
      { title: "Consult", text: "Brand, budget and timeline." },
      { title: "Design", text: "Concepts and mockups, revised until approved." },
      { title: "Produce", text: "Printed, fabricated or manufactured in-house, checked at each stage." },
      { title: "Deliver", text: "Nationwide delivery and professional installation." },
    ],
    clients: ["Nestlé", "Unilever", "Cadbury", "Diageo", "Procter & Gamble", "Promasidor", "Pepsi"],
    faqs: [
      { q: "How long do branding jobs take?", a: "Most print and promotional orders take 3 to 7 business days after artwork approval; large-format work and vehicle wraps take 5 to 10." },
      { q: "Do you deliver and install outside Lagos?", a: "Yes. CBS has offices in Lagos, Abuja and Port Harcourt and installation crews who have worked in all 36 states." },
    ],
    reach: "Offices in Lagos, Abuja and Port Harcourt; installs in all 36 states",
    hours: "Mon to Fri",
    whatsapp: "https://wa.me/2348060001122",
    social: [],
  },
};

// Group-wide figures, each from the business that publishes it.
export const GROUP_FIGURES: { value: string; label: string; source: BusinessKey | "group" }[] = [
  { value: "2009", label: "ECS founded in Lagos", source: "group" },
  { value: "50+", label: "Years of experience and expertise", source: "group" },
  { value: "1,000+", label: "Satisfied customers across Nigeria", source: "group" },
  { value: "25+", label: "Global partners", source: "group" },
  { value: "500+", label: "Warehouse projects", source: "eps-nigeria" },
  { value: "150+", label: "Supermarkets fitted", source: "fers" },
  { value: "130+", label: "Cold rooms installed", source: "fers" },
  { value: "1M+", label: "Packaging units a month", source: "foodpack-solutions" },
  { value: "200+", label: "Vehicles branded", source: "creative-branding-solutions" },
  { value: "36", label: "States reached", source: "group" },
];

export const JOURNEY: { stage: string; text: string; business: BusinessKey }[] = [
  { stage: "Store and distribute", text: "Racking, mezzanines and rack inspection for the warehouse that feeds your outlets.", business: "eps-nigeria" },
  { stage: "Fit out and equip", text: "Shelving, chillers, cold rooms, kitchens and bakeries, installed and serviced.", business: "fers" },
  { stage: "Package", text: "Cups, boxes and bags, printed with your brand in a certified Lagos factory.", business: "foodpack-solutions" },
  { stage: "Promote", text: "POSM, print, vehicle branding and promotions that bring customers in.", business: "creative-branding-solutions" },
];

export const LOCATIONS: { city: string; what: string }[] = [
  { city: "Lagos", what: "Group head office, Isolo Industrial Estate; Foodpack factory; head offices of all four businesses" },
  { city: "Abuja", what: "CBS office; FERS service coverage; Foodpack dealer" },
  { city: "Port Harcourt", what: "CBS office; FERS service coverage" },
  { city: "Kano", what: "FERS service coverage; Foodpack dealer" },
  { city: "Ibadan", what: "Foodpack dealer" },
  { city: "Nationwide", what: "EPS installation crews and CBS installers in all 36 states and the FCT" },
];
