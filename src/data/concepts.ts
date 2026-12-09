/**
 * FynoLabs Concepts: twenty product sites for companies that do not exist, two for each of ten industries.
 * Every one is live at <slug>.fynolabs.si and says on the page that it is a design concept.
 * `moment` is the one thing a visitor can do or watch on that page; it is also the picture's alt text.
 * Pictures: public/img/concepts/<slug>-<width>.webp (the top of each page at 1440px wide).
 */
export type Concept = {
  slug: string;
  name: string;
  /** What the made-up company sells, in two or three words. */
  kind: string;
  industry: string;
  /** The Sanskrit word the name comes from, and what it means. */
  word: string;
  meaning: string;
  moment: string;
};

export const conceptsHub = "https://concepts.fynolabs.si/";
export const conceptUrl = (c: Concept) => `https://${c.slug}.fynolabs.si/`;
export const conceptImage = (c: Concept) => `concepts/${c.slug}`;

export const concepts: Concept[] = [
  { slug: "sutra", name: "Sutra", kind: "Developer platform", industry: "Software", word: "सूत्र", meaning: "thread", moment: "A commit moves along a thread, through a live app mapped onto a rendered laptop." },
  { slug: "akasha", name: "Akasha", kind: "Cloud infrastructure", industry: "Software", word: "आकाश", meaning: "sky", moment: "Drag the traffic: machines drop onto the stack and the hourly cost follows." },
  { slug: "prana", name: "Prana", kind: "Yearly health check", industry: "Medical", word: "प्राण", meaning: "breath", moment: "One year of results is a dot; add four more and each marker shows which way it is going." },
  { slug: "nadi", name: "Nadi", kind: "Heart-monitoring ring", industry: "Medical", word: "नाडी", meaning: "pulse", moment: "A titanium ring turns as the page scrolls." },
  { slug: "kavacha", name: "Kavacha", kind: "Zero-trust access", industry: "Cybersecurity", word: "कवच", meaning: "armour", moment: "A real login and a look-alike: the key answers one and not the other." },
  { slug: "raksha", name: "Raksha", kind: "Network decoy", industry: "Cybersecurity", word: "रक्षा", meaning: "protection", moment: "Touch the decoy and a stopwatch runs the four seconds to the cut-off." },
  { slug: "nyaya", name: "Nyaya", kind: "Law firm", industry: "Legal", word: "न्याय", meaning: "justice", moment: "The price list is the hero: add a piece of work and see the total and the date." },
  { slug: "vidhi", name: "Vidhi", kind: "Contract review", industry: "Legal", word: "विधि", meaning: "rule", moment: "A contract read clause by clause, with one tracked change in three states." },
  { slug: "dhyana", name: "Dhyana", kind: "Deep-work dial", industry: "Productivity", word: "ध्यान", meaning: "focus", moment: "Turn a machined dial on the page; a session quiets the page around it." },
  { slug: "kriya", name: "Kriya", kind: "Team task manager", industry: "Productivity", word: "क्रिया", meaning: "action", moment: "Press Pass it on: one orange card hops to the next person's tray." },
  { slug: "artha", name: "Artha", kind: "Investing app", industry: "Finance", word: "अर्थ", meaning: "wealth", moment: "A goal planner with a band for good and bad markets, on three rendered phones." },
  { slug: "nidhi", name: "Nidhi", kind: "Savings bank", industry: "Finance", word: "निधि", meaning: "treasure", moment: "Four sliders split a salary into pots, and the split draws itself." },
  { slug: "vastu", name: "Vastu", kind: "Architecture studio", industry: "Real estate", word: "वास्तु", meaning: "dwelling", moment: "A card model of a house builds itself as you scroll." },
  { slug: "alaya", name: "Alaya", kind: "Home buying", industry: "Real estate", word: "आलय", meaning: "abode", moment: "Set a price and a deposit: every cost on the day and every month after." },
  { slug: "vidya", name: "Vidya", kind: "Online school", industry: "Education", word: "विद्या", meaning: "knowledge", moment: "A real two-minute lesson: drag a right triangle, then answer one question." },
  { slug: "bodhi", name: "Bodhi", kind: "Languages for kids", industry: "Education", word: "बोधि", meaning: "awakening", moment: "Drag through thirty nights: a bedtime story's words turn Spanish a few at a time." },
  { slug: "prithvi", name: "Prithvi", kind: "Carbon removal", industry: "Climate", word: "पृथ्वी", meaning: "earth", moment: "Drag two years: a rock core turns white as the carbon sets." },
  { slug: "surya", name: "Surya", kind: "Home solar", industry: "Climate", word: "सूर्य", meaning: "sun", moment: "One day, hour by hour: the sun crosses a model house as you scroll." },
  { slug: "medha", name: "Medha", kind: "AI agents", industry: "AI", word: "मेधा", meaning: "intellect", moment: "Pick a job and watch an agent run it, stopping to ask before a refund." },
  { slug: "chitta", name: "Chitta", kind: "AI research lab", industry: "AI", word: "चित्त", meaning: "mind", moment: "A sentence traced through a model; change the country and the answer changes." },
];

/** How many show on the Work page before "Show all". Six fills two rows of three and three rows of two. */
export const CONCEPTS_FIRST = 6;
