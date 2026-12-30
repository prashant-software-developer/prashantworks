/**
 * FynoLabs Concepts: 154 product pages for companies that do not exist, in eight sets. Each set is made a different way.
 * Every page is live and says on the page that it is a FynoLabs design concept. The list follows the order of
 * concepts.fynolabs.si (scripts/hub/data.mjs in the fynolabs-concepts repository); add a page there and here together.
 * Pictures: public/img/concepts/<slug>-<width>.webp (the top of each page at 1440px wide). Names are unique across sets.
 */
export type ConceptSetId = "3d" | "film" | "marble" | "halftone" | "print" | "cyber" | "arcade" | "move";

export type ConceptSet = {
  id: ConceptSetId;
  /** The set's number on the hub. */
  no: string;
  name: string;
  /** Short name for filter buttons and card labels. */
  chip: string;
  /** One line on what the set is, as the hub has it. */
  line: string;
  /** What a card's picture shows, for its alt text. */
  look: string;
};

export const conceptSets: ConceptSet[] = [
  { id: "3d", no: "01", name: "In three dimensions", chip: "In 3D", line: "Every laptop, phone and object is modelled and lit for its page, and the app on each screen is live HTML.", look: "a product modelled and rendered in 3D" },
  { id: "film", no: "02", name: "On film", chip: "On film", line: "Dark glass landing pages, each built on one cinematic picture, with the product shown at every step.", look: "a dark page built on one rendered picture with a film finish" },
  { id: "marble", no: "03", name: "In marble", chip: "In marble", line: "Bright painted classical scenes, a serif headline and the product dashboard already on screen.", look: "a painted classical scene with the product dashboard in it" },
  { id: "halftone", no: "04", name: "In halftone", chip: "In halftone", line: "One quiet system for forty data products: serif, mono, hairlines, a live chart and one blue drawing dithered in code.", look: "serif type, hairlines and a blue drawing dithered in code" },
  { id: "print", no: "05", name: "In print", chip: "In print", line: "SaaS landing pages in two spot inks on paper. The name is the picture, and every page has a figure you can work.", look: "the name set large in two spot inks on paper" },
  { id: "cyber", no: "06", name: "On watch", chip: "On watch", line: "Twenty dark sites for cybersecurity agents. Every one has its own layout, drawing and a demo you can work.", look: "a dark page with a drawing made in code" },
  { id: "arcade", no: "07", name: "Press start", chip: "Press start", line: "Twenty made-up companies, twenty kinds of nineties game. Every one of these websites can be played.", look: "a page painted in pixels that plays as a nineties game" },
  { id: "move", no: "08", name: "Made to move", chip: "Made to move", line: "Ten made-up AI and robotics companies. Every site has its own look, a drawing that moves and something to try.", look: "a page with a drawing that moves, made in code" },
];

/** "Eight", for sentences that count the sets. */
export const setsWord = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"][conceptSets.length] ?? String(conceptSets.length);

export type Concept = {
  set: ConceptSetId;
  slug: string;
  name: string;
  /** What the made-up company sells, in a few words. */
  kind: string;
  industry: string;
  /** The Sanskrit word the name comes from, and what it means (first set). */
  word?: string;
  meaning?: string;
  /** The one thing a visitor can do or watch on that page (first set); it is also the picture's alt text. */
  moment?: string;
};

export const conceptsHub = "https://concepts.fynolabs.si/";
/** The 3D pages have their own subdomains; every other set sits under the hub. */
export const conceptUrl = (c: Concept) => (c.set === "3d" ? `https://${c.slug}.fynolabs.si/` : `${conceptsHub}${c.set}/${c.slug}/`);
export const conceptImage = (c: Concept) => `concepts/${c.slug}`;
export const conceptSet = (c: Concept) => conceptSets.find((s) => s.id === c.set)!;
/** "Developer platform" reads "developer platform" mid-sentence; "AI agents" and "CRM for small sales teams" keep their capitals. */
const midSentence = (s: string) => (/^[A-Z]{2,}\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
export const conceptAlt = (c: Concept) =>
  `${c.name}, a concept site for ${midSentence(c.kind)}. ${c.moment ?? `From the set ${conceptSet(c).name}: ${conceptSet(c).look}.`}`;

export const concepts: Concept[] = [
  /* 01 In three dimensions: two for each of ten industries, each on its own subdomain */
  { set: "3d", slug: "sutra", name: "Sutra", kind: "Developer platform", industry: "Software", word: "सूत्र", meaning: "thread", moment: "A commit moves along a thread, through a live app mapped onto a rendered laptop." },
  { set: "3d", slug: "akasha", name: "Akasha", kind: "Cloud infrastructure", industry: "Software", word: "आकाश", meaning: "sky", moment: "Drag the traffic: machines drop onto the stack and the hourly cost follows." },
  { set: "3d", slug: "prana", name: "Prana", kind: "Yearly health check", industry: "Medical", word: "प्राण", meaning: "breath", moment: "One year of results is a dot; add four more and each marker shows which way it is going." },
  { set: "3d", slug: "nadi", name: "Nadi", kind: "Heart-monitoring ring", industry: "Medical", word: "नाडी", meaning: "pulse", moment: "A titanium ring turns as the page scrolls." },
  { set: "3d", slug: "kavacha", name: "Kavacha", kind: "Zero-trust access", industry: "Cybersecurity", word: "कवच", meaning: "armour", moment: "A real login and a look-alike: the key answers one and not the other." },
  { set: "3d", slug: "raksha", name: "Raksha", kind: "Network decoy", industry: "Cybersecurity", word: "रक्षा", meaning: "protection", moment: "Touch the decoy and a stopwatch runs the four seconds to the cut-off." },
  { set: "3d", slug: "nyaya", name: "Nyaya", kind: "Law firm", industry: "Legal", word: "न्याय", meaning: "justice", moment: "The price list is the hero: add a piece of work and see the total and the date." },
  { set: "3d", slug: "vidhi", name: "Vidhi", kind: "Contract review", industry: "Legal", word: "विधि", meaning: "rule", moment: "A contract read clause by clause, with one tracked change in three states." },
  { set: "3d", slug: "dhyana", name: "Dhyana", kind: "Deep-work dial", industry: "Productivity", word: "ध्यान", meaning: "focus", moment: "Turn a machined dial on the page; a session quiets the page around it." },
  { set: "3d", slug: "kriya", name: "Kriya", kind: "Team task manager", industry: "Productivity", word: "क्रिया", meaning: "action", moment: "Press Pass it on: one orange card hops to the next person's tray." },
  { set: "3d", slug: "artha", name: "Artha", kind: "Investing app", industry: "Finance", word: "अर्थ", meaning: "wealth", moment: "A goal planner with a band for good and bad markets, on three rendered phones." },
  { set: "3d", slug: "nidhi", name: "Nidhi", kind: "Savings bank", industry: "Finance", word: "निधि", meaning: "treasure", moment: "Four sliders split a salary into pots, and the split draws itself." },
  { set: "3d", slug: "vastu", name: "Vastu", kind: "Architecture studio", industry: "Real estate", word: "वास्तु", meaning: "dwelling", moment: "A card model of a house builds itself as you scroll." },
  { set: "3d", slug: "alaya", name: "Alaya", kind: "Home buying", industry: "Real estate", word: "आलय", meaning: "abode", moment: "Set a price and a deposit: every cost on the day and every month after." },
  { set: "3d", slug: "vidya", name: "Vidya", kind: "Online school", industry: "Education", word: "विद्या", meaning: "knowledge", moment: "A real two-minute lesson: drag a right triangle, then answer one question." },
  { set: "3d", slug: "bodhi", name: "Bodhi", kind: "Languages for kids", industry: "Education", word: "बोधि", meaning: "awakening", moment: "Drag through thirty nights: a bedtime story's words turn Spanish a few at a time." },
  { set: "3d", slug: "prithvi", name: "Prithvi", kind: "Carbon removal", industry: "Climate", word: "पृथ्वी", meaning: "earth", moment: "Drag two years: a rock core turns white as the carbon sets." },
  { set: "3d", slug: "surya", name: "Surya", kind: "Home solar", industry: "Climate", word: "सूर्य", meaning: "sun", moment: "One day, hour by hour: the sun crosses a model house as you scroll." },
  { set: "3d", slug: "medha", name: "Medha", kind: "AI agents", industry: "AI", word: "मेधा", meaning: "intellect", moment: "Pick a job and watch an agent run it, stopping to ask before a refund." },
  { set: "3d", slug: "chitta", name: "Chitta", kind: "AI research lab", industry: "AI", word: "चित्त", meaning: "mind", moment: "A sentence traced through a model; change the country and the answer changes." },
  /* 02 On film */
  { set: "film", slug: "tara", name: "Tara", kind: "AI research lab", industry: "AI" },
  { set: "film", slug: "setu", name: "Setu", kind: "Integration platform", industry: "Software" },
  { set: "film", slug: "deepa", name: "Deepa", kind: "Uptime monitoring", industry: "Software" },
  { set: "film", slug: "nauka", name: "Nauka", kind: "Banking for startups", industry: "Finance" },
  { set: "film", slug: "marga", name: "Marga", kind: "Fleet routing", industry: "Operations" },
  { set: "film", slug: "vana", name: "Vana", kind: "Carbon accounting", industry: "Climate" },
  { set: "film", slug: "jala", name: "Jala", kind: "Data streaming", industry: "Software" },
  { set: "film", slug: "griha", name: "Griha", kind: "Home energy", industry: "Climate" },
  { set: "film", slug: "kshetra", name: "Kshetra", kind: "Farm intelligence", industry: "Operations" },
  { set: "film", slug: "vayu", name: "Vayu", kind: "Wind forecasting", industry: "Climate" },
  { set: "film", slug: "dvara", name: "Dvara", kind: "Sign-in and access", industry: "Security" },
  { set: "film", slug: "lekha", name: "Lekha", kind: "Writing tool", industry: "Workplace" },
  { set: "film", slug: "shruti", name: "Shruti", kind: "Voice AI", industry: "AI" },
  { set: "film", slug: "kala", name: "Kala", kind: "Scheduling", industry: "Workplace" },
  { set: "film", slug: "mitra", name: "Mitra", kind: "Customer support", industry: "Sales" },
  { set: "film", slug: "drishti", name: "Drishti", kind: "Computer vision", industry: "AI" },
  { set: "film", slug: "kosha", name: "Kosha", kind: "Backups", industry: "Software" },
  { set: "film", slug: "yatra", name: "Yatra", kind: "Team travel", industry: "Workplace" },
  { set: "film", slug: "bija", name: "Bija", kind: "Seed fund", industry: "Finance" },
  { set: "film", slug: "megha", name: "Megha", kind: "Data warehouse", industry: "Software" },
  /* 03 In marble */
  { set: "marble", slug: "ganita", name: "Ganita", kind: "Product analytics", industry: "Software" },
  { set: "marble", slug: "mudra", name: "Mudra", kind: "Billing and invoicing", industry: "Finance" },
  { set: "marble", slug: "sampark", name: "Sampark", kind: "CRM for small sales teams", industry: "Sales" },
  { set: "marble", slug: "granth", name: "Granth", kind: "Company knowledge base", industry: "Workplace" },
  /* 04 In halftone */
  { set: "halftone", slug: "bindu", name: "Bindu", kind: "Predictive market analytics", industry: "Finance" },
  { set: "halftone", slug: "rekha", name: "Rekha", kind: "Cross-border reconciliation", industry: "Finance" },
  { set: "halftone", slug: "anka", name: "Anka", kind: "Algorithmic risk modelling", industry: "Finance" },
  { set: "halftone", slug: "gati", name: "Gati", kind: "Dynamic asset allocation", industry: "Finance" },
  { set: "halftone", slug: "kendra", name: "Kendra", kind: "Treasury command centre", industry: "Finance" },
  { set: "halftone", slug: "dhara", name: "Dhara", kind: "Real-time payment rails", industry: "Finance" },
  { set: "halftone", slug: "tarang", name: "Tarang", kind: "Demand forecasting", industry: "Operations" },
  { set: "halftone", slug: "disha", name: "Disha", kind: "Supply route intelligence", industry: "Operations" },
  { set: "halftone", slug: "ambara", name: "Ambara", kind: "Cloud cost attribution", industry: "Software" },
  { set: "halftone", slug: "netra", name: "Netra", kind: "Fraud signal detection", industry: "Security" },
  { set: "halftone", slug: "tantu", name: "Tantu", kind: "Identity graph resolution", industry: "Software" },
  { set: "halftone", slug: "jaala", name: "Jaala", kind: "Vendor network mapping", industry: "Operations" },
  { set: "halftone", slug: "ghana", name: "Ghana", kind: "Inventory position ledger", industry: "Operations" },
  { set: "halftone", slug: "yukti", name: "Yukti", kind: "Deal flow scoring", industry: "Finance" },
  { set: "halftone", slug: "sankhya", name: "Sankhya", kind: "Revenue recognition engine", industry: "Finance" },
  { set: "halftone", slug: "spanda", name: "Spanda", kind: "Infrastructure health pulse", industry: "Software" },
  { set: "halftone", slug: "kona", name: "Kona", kind: "Pricing elasticity studio", industry: "Sales" },
  { set: "halftone", slug: "vritta", name: "Vritta", kind: "Customer churn radar", industry: "Sales" },
  { set: "halftone", slug: "chakra", name: "Chakra", kind: "Compliance audit trail", industry: "Security" },
  { set: "halftone", slug: "surang", name: "Surang", kind: "Data pipeline observability", industry: "Software" },
  { set: "halftone", slug: "ketu", name: "Ketu", kind: "Incident timeline explorer", industry: "Software" },
  { set: "halftone", slug: "koshtha", name: "Koshtha", kind: "Spreadsheet lineage audit", industry: "Software" },
  { set: "halftone", slug: "vega", name: "Vega", kind: "Latency budget planner", industry: "Software" },
  { set: "halftone", slug: "laya", name: "Laya", kind: "Payroll cadence engine", industry: "Workplace" },
  { set: "halftone", slug: "kunda", name: "Kunda", kind: "Money market monitor", industry: "Finance" },
  { set: "halftone", slug: "nabha", name: "Nabha", kind: "Weather risk underwriting", industry: "Finance" },
  { set: "halftone", slug: "sopana", name: "Sopana", kind: "Pricing tier simulator", industry: "Sales" },
  { set: "halftone", slug: "shakha", name: "Shakha", kind: "Organisation cost tree", industry: "Finance" },
  { set: "halftone", slug: "shila", name: "Shila", kind: "Reserve adequacy review", industry: "Finance" },
  { set: "halftone", slug: "varga", name: "Varga", kind: "Customer segmentation", industry: "Sales" },
  { set: "halftone", slug: "yantra", name: "Yantra", kind: "Workflow automation audit", industry: "Workplace" },
  { set: "halftone", slug: "ritu", name: "Ritu", kind: "Seasonal workforce planning", industry: "Workplace" },
  { set: "halftone", slug: "pramana", name: "Pramana", kind: "Benchmark index", industry: "Finance" },
  { set: "halftone", slug: "akshara", name: "Akshara", kind: "Contract clause analytics", industry: "Legal" },
  { set: "halftone", slug: "dhvani", name: "Dhvani", kind: "Call sentiment monitor", industry: "Sales" },
  { set: "halftone", slug: "sanchaya", name: "Sanchaya", kind: "Savings goal engine", industry: "Finance" },
  { set: "halftone", slug: "patra", name: "Patra", kind: "Invoice ageing tracker", industry: "Finance" },
  { set: "halftone", slug: "tula", name: "Tula", kind: "Carbon offset ledger", industry: "Climate" },
  { set: "halftone", slug: "padma", name: "Padma", kind: "Grant portfolio tracker", industry: "Public good" },
  { set: "halftone", slug: "rashi", name: "Rashi", kind: "Tax provision calculator", industry: "Finance" },
  /* 05 In print */
  { set: "print", slug: "jiva", name: "Jiva", kind: "Appointment planning for veterinary clinics", industry: "Animal health" },
  { set: "print", slug: "paka", name: "Paka", kind: "Prep planning for restaurant kitchens", industry: "Hospitality" },
  { set: "print", slug: "atithi", name: "Atithi", kind: "Rooms and housekeeping for independent hotels", industry: "Hospitality" },
  { set: "print", slug: "sura", name: "Sura", kind: "Tank planning for craft breweries", industry: "Food and drink" },
  { set: "print", slug: "ojas", name: "Ojas", kind: "Class booking for fitness studios", industry: "Fitness" },
  { set: "print", slug: "shishu", name: "Shishu", kind: "Ratios and rotas for nurseries", industry: "Early years" },
  { set: "print", slug: "ranga", name: "Ranga", kind: "Ticketing for theatres and small venues", industry: "Arts and venues" },
  { set: "print", slug: "shala", name: "Shala", kind: "Timetabling for secondary schools", industry: "Education" },
  { set: "print", slug: "nivasa", name: "Nivasa", kind: "Rent collection for property managers", industry: "Property" },
  { set: "print", slug: "shilpi", name: "Shilpi", kind: "Job scheduling for trades and field teams", industry: "Trades" },
  { set: "print", slug: "ratha", name: "Ratha", kind: "Job cards for independent garages", industry: "Automotive" },
  { set: "print", slug: "loha", name: "Loha", kind: "Machine uptime for machine shops", industry: "Manufacturing" },
  { set: "print", slug: "shodha", name: "Shodha", kind: "Sample tracking for research labs", industry: "Science" },
  { set: "print", slug: "udara", name: "Udara", kind: "Regular giving for charities", industry: "Charity" },
  { set: "print", slug: "sangraha", name: "Sangraha", kind: "Exhibition planning for museums and galleries", industry: "Museums" },
  { set: "print", slug: "tadit", name: "Tadit", kind: "Load sharing for EV charging sites", industry: "Energy" },
  { set: "print", slug: "svara", name: "Svara", kind: "Royalty splits for bands and small labels", industry: "Music" },
  { set: "print", slug: "sagara", name: "Sagara", kind: "Berth planning for ports and marinas", industry: "Maritime" },
  { set: "print", slug: "punar", name: "Punar", kind: "Collection rounds for recycling and waste teams", industry: "Recycling" },
  { set: "print", slug: "seva", name: "Seva", kind: "Care rotas for home care teams", industry: "Care" },
  /* 06 On watch: twenty cybersecurity agents, under concepts.fynolabs.si/cyber/ */
  { set: "cyber", slug: "jagara", name: "Jagara", kind: "Alert triage agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "vedha", name: "Vedha", kind: "Penetration testing agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "ropana", name: "Ropana", kind: "Vulnerability repair agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "abhijna", name: "Abhijna", kind: "Identity for AI agents", industry: "Cybersecurity" },
  { set: "cyber", slug: "argala", name: "Argala", kind: "Gateway for agent tools", industry: "Cybersecurity" },
  { set: "cyber", slug: "maryada", name: "Maryada", kind: "Behaviour guard for AI agents", industry: "Cybersecurity" },
  { set: "cyber", slug: "tarka", name: "Tarka", kind: "Red team for AI assistants", industry: "Cybersecurity" },
  { set: "cyber", slug: "maricha", name: "Maricha", kind: "Decoy agents for scams", industry: "Cybersecurity" },
  { set: "cyber", slug: "kantha", name: "Kantha", kind: "Caller verification agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "pratirupa", name: "Pratirupa", kind: "Lookalike takedown agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "vyuha", name: "Vyuha", kind: "Cloud attack path agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "adhikara", name: "Adhikara", kind: "Access review agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "mrigaya", name: "Mrigaya", kind: "Threat hunting agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "lakshana", name: "Lakshana", kind: "Detection engineering agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "itihasa", name: "Itihasa", kind: "Breach investigation agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "vishvasa", name: "Vishvasa", kind: "Vendor risk agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "sthira", name: "Sthira", kind: "Plant security agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "kilaka", name: "Kilaka", kind: "Post-quantum migration agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "srotas", name: "Srotas", kind: "Software supply chain agent", industry: "Cybersecurity" },
  { set: "cyber", slug: "avarana", name: "Avarana", kind: "Data leak agent", industry: "Cybersecurity" },
  /* 07 Press start: twenty companies, each site a different kind of nineties game, under concepts.fynolabs.si/arcade/ */
  { set: "arcade", slug: "vanya", name: "Vanya", kind: "Tree planting", industry: "Climate" },
  { set: "arcade", slug: "laghu", name: "Laghu", kind: "Pocket phone", industry: "Electronics" },
  { set: "arcade", slug: "tikshna", name: "Tikshna", kind: "Hot sauce maker", industry: "Food and drink" },
  { set: "arcade", slug: "sarathi", name: "Sarathi", kind: "Fast chargers for road trips", industry: "Energy" },
  { set: "arcade", slug: "shikhara", name: "Shikhara", kind: "Mountain huts to rent", industry: "Travel" },
  { set: "arcade", slug: "mela", name: "Mela", kind: "Street market planner", industry: "Events" },
  { set: "arcade", slug: "rahasya", name: "Rahasya", kind: "Escape house", industry: "Leisure" },
  { set: "arcade", slug: "vakya", name: "Vakya", kind: "Language school", industry: "Education" },
  { set: "arcade", slug: "bhandara", name: "Bhandara", kind: "Self storage", industry: "Property" },
  { set: "arcade", slug: "danta", name: "Danta", kind: "Dentist for children", industry: "Medical" },
  { set: "arcade", slug: "vahana", name: "Vahana", kind: "House movers", industry: "Home services" },
  { set: "arcade", slug: "vihaga", name: "Vihaga", kind: "Hot-air balloon rides", industry: "Travel" },
  { set: "arcade", slug: "palana", name: "Palana", kind: "Neighbourhood vet", industry: "Animal health" },
  { set: "arcade", slug: "madhura", name: "Madhura", kind: "Ice cream parlour", industry: "Food and drink" },
  { set: "arcade", slug: "tala", name: "Tala", kind: "Dance studio", industry: "Arts and venues" },
  { set: "arcade", slug: "phena", name: "Phena", kind: "Laundry with a pick-up round", industry: "Home services" },
  { set: "arcade", slug: "kandara", name: "Kandara", kind: "Second-hand bookshop", industry: "Retail" },
  { set: "arcade", slug: "pankti", name: "Pankti", kind: "Caterer for very big dinners", industry: "Food and drink" },
  { set: "arcade", slug: "matsya", name: "Matsya", kind: "River fishing school", industry: "Leisure" },
  { set: "arcade", slug: "paduka", name: "Paduka", kind: "Trainer and shoe repair", industry: "Trades" },
  /* 08 Made to move: ten AI and robotics companies, under concepts.fynolabs.si/move/ */
  { set: "move", slug: "hasta", name: "Hasta", kind: "Robot hands", industry: "Robotics" },
  { set: "move", slug: "krama", name: "Krama", kind: "Walking robots", industry: "Robotics" },
  { set: "move", slug: "chhaya", name: "Chhaya", kind: "Robot training data", industry: "AI" },
  { set: "move", slug: "lochana", name: "Lochana", kind: "Robot vision", industry: "Robotics" },
  { set: "move", slug: "vyayama", name: "Vyayama", kind: "Practice worlds for robots", industry: "AI" },
  { set: "move", slug: "bharika", name: "Bharika", kind: "Warehouse robots", industry: "Logistics" },
  { set: "move", slug: "shyena", name: "Shyena", kind: "Inspection drones", industry: "Energy" },
  { set: "move", slug: "halika", name: "Halika", kind: "Weeding robots for farms", industry: "Farming" },
  { set: "move", slug: "vimarsha", name: "Vimarsha", kind: "AI research lab", industry: "AI" },
  { set: "move", slug: "sevaka", name: "Sevaka", kind: "A robot for the home", industry: "Robotics" },
];

/** How many show on the Work page before "Show all": one from every set. Eight fills four rows of two, and with the hub card three rows of three. */
export const CONCEPTS_FIRST = 8;
