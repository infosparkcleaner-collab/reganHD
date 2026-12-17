// Single source of truth for company details.
// Source: client catalogue "Regan_HD_Final_Catalogue_Rev10.pdf" (Dec 2026). Items marked TODO still need the client.
export const site = {
  name: "Regan HD",
  legalName: "Regan HD Inc.",
  brandLine: "Complete Brake Solutions",
  slogan: "Assembled in Canada. Built for North America.",
  tagline: "Remanufactured brake shoes, new brake shoe kits, linings and hardware kits for heavy-duty trucks.",
  domain: "https://www.reganhd.com",
  contact: {
    email: "info@reganhd.com",
    // TODO: client to supply a phone number and business hours (not in the catalogue).
    phone: null as string | null,
    phoneHref: null as string | null,
    address: {
      street: "600 Orwell St #14",
      city: "Mississauga",
      region: "ON",
      postalCode: "L5A 3R9",
      country: "CA",
    },
  },
} as const;

export const addressLines = [site.contact.address.street, `${site.contact.address.city}, ${site.contact.address.region} ${site.contact.address.postalCode}`];

// "Our North American locations" map in the catalogue.
export const locations = [
  { city: "Toronto", region: "ON", country: "Canada" },
  { city: "Winnipeg", region: "MB", country: "Canada" },
  { city: "Edison", region: "NJ", country: "United States" },
] as const;

export const nav = [
  { label: "Remanufacturing", href: "/services" },
  { label: "Products", href: "/products" },
  // { label: "Trucking", href: "/trucking" },
  { label: "Contact", href: "/contact" },
] as const;

// FMSI numbers. Every lining line in the catalogue is offered in all six core numbers.
export const skus = ["4707", "4709", "4711", "4719", "4720", "4515"] as const;
// Added by the client (Dec 2026). Which linings each comes in is not confirmed yet: "lining options on request".
// TODO: client to confirm lining availability per number.
export const moreSkus = ["4715Q", "4725", "4692 Q2", "1443E", "4719E2"] as const;
export const allSkus = [...skus, ...moreSkus] as const;

// Generated photography (ChatGPT image set, graded to match). TODO: swap for real Regan HD shoot when available.
export const img = {
  heroShop: "/images/photos/liningsonBen.png",
  sandblast: "/images/site/sandblast.jpg",
  rivet: "/images/photos/riveting.png",
  cores: "/images/site/cores.jpg",
  finished: "/images/photos/curved_brake_table.png",
  warehouse: "/images/site/warehouse.jpg",
  truck: "/images/site/truck-highway.jpg",
  fleet: "/images/site/fleet-yard.jpg",
  worker: "/images/photos/worker-brake-shoe.png",
  box: "/images/photos/stop-box-kit.jpeg",
  reganBox: "/images/photos/regan-hd-box.jpg",
  // Cropped from the client catalogue (low resolution, about 640px wide).
  beforeAfter: "/images/catalogue/before-after.jpg",
} as const;

// New brake shoe kit boxes, shown side by side (home "New brake shoe kits" card and the products hero).
export const kitBoxes = [
  { src: img.reganBox, label: "Regan HD kit", alt: "Regan HD heavy-duty brake shoe kit box, Complete Brake Solutions, assembled in Canada" },
  { src: img.box, label: "Marathon Stop Box Kit", alt: "Marathon Stop Box Kit heavy-duty brake shoe kit box" },
] as const;

// The two things Regan HD sells (catalogue cover).
export const offers = [
  {
    key: "refurbish",
    t: "Remanufactured brakes",
    d: "Send us your worn cores. We strip, blast, paint, reline and rivet them, check them against OEM standards and ship them back ready to fit.",
    cta: "How we remanufacture",
    href: "/services",
    image: img.beforeAfter,
    alt: "A rusted used brake shoe beside the same shoe after refurbishing, cleaned and painted black",
  },
  {
    key: "new",
    t: "New brake shoe kits",
    d: "New heavy-duty brake shoes with your choice of Regan or Marathon lining, plus hardware kits. Ordered by FMSI number.",
    cta: "See products",
    href: "/products",
    image: img.box,
    alt: "Regan HD and Marathon Stop Box Kit brake shoe kit boxes",
  },
] as const;

// Catalogue page 3: "Our refurbishing process".
export const processSteps = [
  { t: "Receiving and inspection", d: "Incoming cores are received and inspected for cracks, wear and overall condition to make sure they meet our refurbishing standards." },
  { t: "Cleaning and washing", d: "Shoes are cleaned and washed to remove grease, dirt and contaminants." },
  { t: "De-riveting", d: "Old rivets are removed and the worn lining is taken off to prepare the shoe for refurbishing." },
  { t: "Sandblasting", d: "Shoes are sandblasted to remove rust, scale and residue, leaving a clean surface for paint and relining." },
  { t: "Painting", d: "Shoes are coated with a durable, protective paint to resist corrosion and extend service life." },
  { t: "Riveting", d: "New brake lining is positioned and riveted on industrial equipment for a strong, durable bond." },
  { t: "Quality check", d: "Each shoe is inspected for dimensions, rivet integrity, lining fit and overall performance against OEM standards." },
  { t: "Packing", d: "Approved shoes are packed, labelled and prepared for shipment so they arrive in good condition." },
] as const;

// The eight steps grouped into four photographed stages (home page and llms.txt).
export const shoeStages = [
  { title: "Received and inspected", steps: "Step 01", text: "Worn cores come in and are checked for cracks, wear and condition against our refurbishing standards.", image: img.cores, alt: "A bin of worn, rusty brake shoe cores waiting to be remanufactured" },
  { title: "Washed, stripped and blasted", steps: "Steps 02 to 04", text: "Grease and dirt are washed off, old rivets and lining come off, and the shoe is sandblasted to clean steel.", image: img.sandblast, alt: "Gloved hands holding a brake shoe inside a sandblasting cabinet" },
  { title: "Painted and relined", steps: "Steps 05 and 06", text: "A protective coat of paint goes on, then new lining is riveted to the shoe on the press.", image: img.rivet, alt: "A riveting press fastening new lining to a steel brake shoe" },
  { title: "Checked and packed", steps: "Steps 07 and 08", text: "Dimensions, rivets and lining fit are checked against OEM standards before each shoe is labelled and packed.", image: img.finished, alt: "Rows of remanufactured brake shoes with fresh lining" },
] as const;

// Catalogue page 2 icons.
export const benefits = [
  { t: "Reuse and recycle", d: "The steel shoe goes back into service instead of into scrap." },
  { t: "Quality inspection", d: "Cores are inspected on arrival, and every finished shoe is checked before packing." },
  { t: "Cost effective", d: "A remanufactured shoe costs less than new, with new lining and fresh paint." },
  { t: "Environmentally friendly", d: "Reusing cores means less new steel and less waste." },
] as const;

export const processFacts = [
  { k: "Remanufactured", v: "8-step process" },
  { k: "Checked against", v: "OEM standards" },
  { k: "Linings", v: "Regan and Marathon" },
  { k: "FMSI", v: "4707, 4709, 4711 +3" },
  { k: "Assembled", v: "in Canada" },
] as const;

export type Lining = {
  slug: string;
  name: string;
  brand: "Regan" | "Marathon";
  rating: string;
  stripe: string; // edge colour on the lining, as shown in the catalogue
  stripeHex: string;
  image: string;
  summary: string;
  uses: string[];
};

// Catalogue pages 5 to 7. Application lists are read from the truck pictures on each line.
export const linings: Lining[] = [
  {
    slug: "regan-economy",
    name: "Regan Economy",
    brand: "Regan",
    rating: "23K",
    stripe: "Red",
    stripeHex: "#d7261e",
    image: "/images/catalogue/lining-economy.jpg",
    summary: "An everyday lining for highway and regional work.",
    uses: ["Highway tractors", "Box trucks", "Dry van trailers", "Flatbed trailers"],
  },
  {
    slug: "regan-severe-duty",
    name: "Regan Severe Duty",
    brand: "Regan",
    rating: "23K",
    stripe: "Purple",
    stripeHex: "#9b5bd0",
    image: "/images/catalogue/lining-severe-duty.jpg",
    summary: "A premium, non-asbestos lining with high friction and long lining life for demanding applications.",
    uses: ["Dump trucks", "Tri-axle trailers", "Tri-axle flatbeds", "Buses"],
  },
  {
    slug: "marathon-gl23",
    name: "Marathon GL23",
    brand: "Marathon",
    rating: "23K",
    stripe: "Green",
    stripeHex: "#16917a",
    image: "/images/catalogue/lining-gl23.jpg",
    summary: "A line-haul lining for tractors and van trailers.",
    uses: ["Highway tractors", "Dry van trailers"],
  },
  {
    slug: "marathon-fleet-star",
    name: "Marathon Fleet Star (FS23)",
    brand: "Marathon",
    rating: "23K",
    stripe: "Orange",
    stripeHex: "#e57a1f",
    image: "/images/catalogue/lining-fleet-star.jpg",
    summary: "A premium friction material for general freight, line haul and heavy loads, with consistent braking, long life and good fade recovery.",
    uses: ["Highway tractors", "Flatbed trailers", "General freight", "Heavy loads"],
  },
  {
    slug: "marathon-heat-star",
    name: "Marathon Heat Star",
    brand: "Marathon",
    rating: "23K",
    stripe: "Red",
    stripeHex: "#c8352c",
    image: "/images/catalogue/lining-heat-star.jpg",
    summary: "A premium formulation for vocational fleets, with good fade and recovery and long lining life.",
    uses: ["Refuse trucks", "Dump trucks", "Vocational fleets"],
  },
  {
    slug: "marathon-kvt",
    name: "Marathon KVT",
    brand: "Marathon",
    rating: "25K",
    stripe: "Purple",
    stripeHex: "#7a55c8",
    image: "/images/catalogue/lining-kvt.jpg",
    summary: "The heaviest-rated line, for 25,000 lb axles.",
    uses: ["Refuse trucks", "Car haulers"],
  },
];

// Catalogue page 4: Regan Severe Duty data sheet.
export const severeDuty = {
  features: [
    { t: "High, stable friction", d: "Reliable stopping power" },
    { t: "Long lining life", d: "Excellent wear resistance" },
    { t: "High strength", d: "Superior flexural strength" },
    { t: "Heat and fade resistance", d: "Holds performance under heavy loads" },
    { t: "Smooth, quiet braking", d: "Gentle on drums, consistent pedal feel" },
  ],
  tables: [
    {
      title: "Typical friction properties",
      rows: [
        ["Normal friction", "0.455"],
        ["Hot friction", "0.462"],
        ["Wear friction at 400 °F", "0.429"],
      ],
    },
    {
      title: "Dynamometer test parameters",
      rows: [
        ["Axle rating (GAWR)", "23,000 lb"],
        ["Brake size", "16.5 × 7 in"],
        ["AL factor", "165"],
        ["Rolling radius", "20.8 in"],
      ],
    },
    {
      title: "Physical properties",
      rows: [
        ["Specific gravity", "1.92 to 2.00"],
        ["Gogan hardness", "30 to 35"],
        ["Flexural strength", "6,000 psi"],
      ],
    },
  ],
} as const;

// Catalogue page 6: Marathon Heat Star and Fleet Star FMVSS 121 test conditions.
export const fmvss121 = [
  ["Axle rating", "23,000 lb"],
  ["Brake size", "16.5 × 7 in"],
  ["Brake type", "S-cam"],
  ["Air chamber", "Type 30"],
  ["Slack adjuster", "5.5 in"],
  ["Rolling radius", "19.6 in"],
] as const;

export const audiences = [
  { t: "Fleet maintenance", d: "Keep tractors and trailers on the road with brake shoes ordered by FMSI number." },
  { t: "Heavy-duty repair shops", d: "Shoes, linings and hardware kits ready for the bay, so a brake job is not waiting on parts." },
  { t: "Parts distributors", d: "Repeat orders of remanufactured shoes and new kits, shipped across Canada and the US." },
] as const;

const fmsiList = `${skus.slice(0, -1).join(", ")} and ${skus[skus.length - 1]}`;
const moreFmsiList = `${moreSkus.slice(0, -1).join(", ")} and ${moreSkus[moreSkus.length - 1]}`;

// Answers written from the client catalogue (used on the home page and in FAQPage structured data).
export const faqs = [
  {
    q: "What does Regan HD do?",
    a: "Regan HD supplies brakes for heavy-duty trucks. It remanufactures used brake shoes in an eight-step process and sells new brake shoe kits with top brand linings and hardware kits. Products are assembled in Canada for fleets, repair shops and distributors across North America.",
  },
  {
    q: "What is a remanufactured brake shoe?",
    a: "A used steel brake shoe (a core) that has been inspected, washed, de-riveted, sandblasted, painted and relined with new friction material, then checked for dimensions, rivet integrity and lining fit against OEM standards. It costs less than a new shoe and keeps the steel in service.",
  },
  {
    q: "What are the steps in your refurbishing process?",
    a: `Eight steps: ${processSteps.map((s, i) => `${i + 1}. ${s.t.toLowerCase()}`).join(", ")}.`,
  },
  {
    q: "Which lining should I choose?",
    a: "Regan Economy suits highway tractors, box trucks and van or flatbed trailers. Regan Severe Duty is a premium non-asbestos lining for dump trucks, tri-axle trailers and buses. We also carry Marathon GL23, Fleet Star (FS23), Heat Star and KVT. All are rated for 23,000 lb axles except KVT, which is rated for 25,000 lb.",
  },
  {
    q: "Which FMSI numbers do you supply?",
    a: `FMSI ${fmsiList} come in every lining line. FMSI ${moreFmsiList} are also available, with lining options on request. Tell us the FMSI number and quantity and we will quote price and availability.`,
  },
  {
    q: "Where are you located?",
    a: `Regan HD Inc. is at ${addressLines.join(", ")}, with locations in Toronto, ON, Winnipeg, MB and Edison, NJ.`,
  },
  {
    q: "How do I get a quote?",
    a: `Send the FMSI numbers, lining and quantities through the quote form, or email ${site.contact.email}. Tell us if you have cores to send for remanufacturing.`,
  },
] as const;

// Key facts in one place: short, quotable lines for answer engines (home page "At a glance").
export const atAGlance = [
  { k: "Company", v: `${site.legalName} (${site.name})` },
  { k: "What we do", v: "Remanufacture heavy-duty truck brake shoes and supply new brake shoe kits, brake linings and hardware kits" },
  { k: "Linings", v: linings.map((l) => l.name).join(", ") },
  { k: "FMSI numbers", v: `${skus.join(", ")} (all linings); ${moreSkus.join(", ")} (lining options on request)` },
  { k: "Axle ratings", v: "23,000 lb (all lines except KVT); 25,000 lb (Marathon KVT)" },
  { k: "Process", v: "Eight steps: inspect, wash, de-rivet, sandblast, paint, reline and rivet, quality check, pack" },
  { k: "Origin", v: "Assembled in Canada, built for North America" },
  { k: "Locations", v: locations.map((l) => `${l.city}, ${l.region}`).join("; ") },
  { k: "Address", v: addressLines.join(", ") },
  { k: "Email", v: site.contact.email },
] as const;

export type QA = { q: string; a: string };

const stripeList = linings.map((l) => `${l.name}: ${l.stripe.toLowerCase()}`).join("; ");

export const productFaqs: QA[] = [
  {
    q: "What is an FMSI number?",
    a: `An FMSI number is a standard number from the Friction Materials Standards Institute that identifies a brake shoe or lining by its shape and size, so the same part can be matched across brands. Regan HD supplies FMSI ${fmsiList}, plus ${moreFmsiList}.`,
  },
  {
    q: "What does 23K or 25K mean on a brake lining?",
    a: "It is the axle rating the lining is built for. 23K means a 23,000 lb gross axle weight rating (GAWR) and 25K means 25,000 lb. Regan Economy, Regan Severe Duty, Marathon GL23, Fleet Star and Heat Star are 23K linings; Marathon KVT is a 25K lining.",
  },
  {
    q: "What is the difference between Regan Economy and Regan Severe Duty?",
    a: "Both are Regan HD linings rated for 23,000 lb axles. Regan Economy (red edge) is an everyday lining for highway tractors, box trucks and van or flatbed trailers. Regan Severe Duty (purple edge) is a premium non-asbestos lining with high, stable friction and heat and fade resistance, for dump trucks, tri-axle trailers and buses.",
  },
  {
    q: "What do the coloured edges on the linings mean?",
    a: `Each lining line is colour-coded on its edge so it can be identified on the shoe. ${stripeList}.`,
  },
  {
    q: "Do you sell hardware kits?",
    a: "Yes. Brake hardware kits are available alongside brake shoes and linings. Ask for kit contents by FMSI number.",
  },
];

export const serviceFaqs: QA[] = [
  {
    q: "What is a brake shoe core?",
    a: "A core is a used brake shoe sent back for remanufacturing. The steel shoe is kept; the worn lining and old rivets are removed, the shoe is cleaned, sandblasted and painted, and new friction material is riveted on.",
  },
  {
    q: "What is the difference between remanufactured and new brake shoes?",
    a: "A remanufactured shoe reuses the original steel shoe, restored through an eight-step process and fitted with new lining. A new brake shoe kit uses a new shoe. Both come with new lining and are ordered by FMSI number.",
  },
  {
    q: "Are remanufactured brake shoes as good as new?",
    a: "Regan HD's process restores cores to like-new condition. Every shoe is inspected for dimensions, rivet integrity, lining fit and overall performance against OEM standards before it is packed.",
  },
  {
    q: "Why are brake shoes sandblasted and painted?",
    a: "Sandblasting removes rust, scale and residue and leaves clean steel for paint and relining. The protective paint resists corrosion and extends service life.",
  },
];

export const severeDutyFaqs: QA[] = [
  { q: "Is Regan Severe Duty asbestos-free?", a: "Yes. Regan Severe Duty is a non-asbestos brake lining." },
  {
    q: "What are the friction values of Regan Severe Duty?",
    a: "Typical friction properties: normal friction 0.455, hot friction 0.462 and wear friction at 400 °F of 0.429.",
  },
  {
    q: "What was Regan Severe Duty tested on?",
    a: "Dynamometer test parameters: 23,000 lb axle rating (GAWR), 16.5 × 7 in brake, AL factor 165 and a 20.8 in rolling radius.",
  },
  {
    q: "Which trucks is Regan Severe Duty for?",
    a: "Demanding heavy-duty applications such as dump trucks, tri-axle trailers and flatbeds, and buses. It is available in FMSI " + fmsiList + ".",
  },
];

// Self-contained passages (about 150 words) sized for answer engines to quote whole.
export const aboutPassage = `${site.legalName} is a heavy-duty truck brake supplier at ${addressLines.join(", ")}, with locations in Toronto, Winnipeg and Edison, New Jersey. The company remanufactures used brake shoes (cores) in an eight-step process: each core is inspected, washed, de-riveted, sandblasted and painted, then relined and riveted, checked for dimensions, rivet integrity and lining fit against OEM standards, and packed. Regan HD also supplies new brake shoe kits and hardware kits. Buyers choose from two Regan linings, Economy and the premium non-asbestos Severe Duty, or four Marathon Brake Systems linings: GL23, Fleet Star (FS23), Heat Star and KVT. All six come in FMSI ${fmsiList}, and FMSI ${moreFmsiList} are also available. All are rated for 23,000 lb axles except KVT, which is rated for 25,000 lb. Products are assembled in Canada for fleets, repair shops and parts distributors across North America.`;

export const choosePassage = `Start with the FMSI number of the brake shoe, then match the lining to the work the truck does. Regan HD's six core FMSI numbers (${fmsiList}) come in every lining line, and ${moreFmsiList} are available with lining options on request. For everyday highway and regional work on tractors, box trucks and van or flatbed trailers, Regan Economy and Marathon GL23 are the usual choices. For general freight, line haul and heavy loads, Marathon Fleet Star (FS23) adds consistent braking with good fade and recovery. For hot, stop-start work such as dump trucks, refuse trucks, tri-axle trailers and buses, choose Regan Severe Duty or Marathon Heat Star. For 25,000 lb axles, such as refuse trucks and car haulers, choose Marathon KVT, the only 25K line. Each lining is colour-coded on its edge, so the line can be identified on the shoe.`;
