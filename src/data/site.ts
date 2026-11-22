export const img = (id: string) => `/img/${id}.webp`;

export const contact = {
  name: "Prashant Kumar Singh",
  email: "prashantkumarsingh.work@gmail.com",
  phone: "+91 80093 96321",
  phoneHref: "tel:+918009396321",
  location: "Varanasi, India · Remote",
  call: "https://cal.com/prashantkumarsingh/free-product-discovery-call",
  cv: "https://drive.google.com/file/d/1FkhbsixJt0e38InoJ-Jwux-1TYOxv-fk/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/prashant-product-engineer/",
  x: "https://x.com/prashantworkss",
  github: "https://github.com/prashant-software-developer",
  fynolabs: "https://fynolabs.si",
};

/* Proof, from the Oct 2026 resume */
export const proof = [
  { value: "90%", label: "AI task acceptance" },
  { value: "4.89/5", label: "Average quality rating" },
  { value: "22+", label: "Products shipped" },
  { value: "98%", label: "On-time delivery" },
];

/*
 * The three fixed offers (Nov 2026 repositioning: "AI prototypes into products people trust").
 * Prices agreed with Prashant on 23 Nov 2026. Each offer has its own booking topic.
 */
export const offers = [
  {
    id: "audit",
    art: "review",
    name: "AI reliability audit",
    who: "Teams with an AI feature in beta or live",
    title: "Find out where your AI feature breaks",
    short: "Real cases, edge cases and wrong answers, tested like a frontier lab tests a model. You get a ranked fix list.",
    text: "I test your AI feature the way a frontier lab tests a model: real cases from your product, the edge cases users will hit, and how the interface handles a wrong answer. You get a ranked fix list.",
    price: "$1,500",
    unit: "fixed · 1 week",
    items: ["A test set built from your real use cases", "Failure report: wrong, unsafe, slow or confusing", "UX review of how the feature explains itself", "Ranked fix list with effort estimates", "45-minute walkthrough with your team"],
    cta: "Book an audit call",
  },
  {
    id: "production",
    art: "stack",
    name: "Prototype to production",
    who: "Founders with a Lovable, Bolt, Cursor or no-code MVP",
    title: "Turn your prototype into a real product",
    short: "Keep what works, fix what will break with real users: security, data, payments and speed.",
    text: "Your prototype proved the idea. I keep what works and fix what will break with real users: security, data, payments, speed and the rough edges of the interface, with tests so it stays fixed.",
    price: "from $8,000",
    unit: "fixed · 3–5 weeks",
    items: ["Code, security and data review in week one", "Sign-in, payments and data model done properly", "Interface polish and a small design system", "Tests, error tracking and a deploy pipeline", "30 days of support after launch"],
    cta: "Book a production call",
    featured: true,
  },
  {
    id: "feature",
    art: "chat",
    name: "AI feature sprint",
    who: "SaaS teams adding their first or next AI feature",
    title: "Ship one AI feature your users trust",
    short: "One feature, one user job, designed for wrong answers and tested with evals before launch.",
    text: "One AI feature, scoped around one user job, designed for the moments it is wrong, built into your product and tested with evals before it reaches users.",
    price: "from $6,000",
    unit: "fixed · 2–4 weeks",
    items: ["The feature scoped on one page", "Flow designed for wrong answers and empty states", "Built into your stack with LLM APIs, retrieval or tools", "Evals that show it works before launch", "Launch checklist and monitoring"],
    cta: "Book a feature call",
  },
] as const;

/* "For teams with…", keeping acronyms such as SaaS intact. */
export const forWho = (who: string) => "For " + (/^[A-Z][a-z]+(\s|$)/.test(who) ? who.charAt(0).toLowerCase() + who.slice(1) : who);

/* Older names kept for structured data (seo.ts). */
export const services = offers.map((o) => ({ title: o.name, text: o.text, items: [...o.items] }));

/* Experience: Oct 2026 strategic resume, merged with the older site */
export const experience = [
  {
    role: "Founder & Project Lead",
    company: "FynoLabs",
    note: "AI training & product studio",
    url: "https://fynolabs.si",
    period: "2025 – Present",
    points: [
      "Lead vetted coding and evaluation contributors and reviewers producing benchmark-grade tasks for frontier AI labs and data partners, at a 90% acceptance rate and a 4.89/5 average quality rating.",
      "Built a four-stage review flow: scored trial on the client rubric, peer review of every item, senior calibration when grading drifts, and final sign-off before anything ships.",
      "Track acceptance, rework and throughput per contributor; coach or rotate out low performers and promote strong builders to reviewers.",
      "Agree rubrics, domains and acceptance criteria with clients, run paid pilots with 5–10 vetted experts, then scale to full volume within weeks.",
      "Hands-on author: 50 Terminal-Bench tasks (45 accepted), 9 SWE-bench tasks (7 accepted) and 15 PaperBench reviews (14 accepted).",
    ],
  },
  {
    role: "Co-founder",
    company: "AlloBlue",
    note: "Business phone line with an AI receptionist for small US teams",
    url: "https://alloblue.com/",
    period: "Nov 2026 – Present",
    caseSlug: "alloblue",
    points: [
      "Co-founded AlloBlue: a US business number for small teams, with Eva, an AI receptionist that answers when nobody can and sends the team a summary of every call.",
      "Work on the product end to end: setup in about five minutes with no hardware, a shared conversation hub, and AI summaries and transcripts for every call.",
      "Eva answers only from what the business gives her and hands every other question to the team.",
    ],
  },
  {
    role: "Partner, product & engineering",
    company: "Wispel",
    note: "Parallel dialer for outbound sales teams · US & UK",
    url: "https://wispel.app/",
    period: "Nov 2026 – Present",
    caseSlug: "wispel",
    points: [
      "Back at Wispel as a partner, building and growing the product with the founders.",
      "Wispel dials five numbers at once and connects a rep only when a person answers, with machine and phone-menu detection, voicemail drops and number health scores.",
    ],
  },
  {
    role: "AI Evaluation Contractor",
    company: "Expert data platforms",
    note: "Coding agents and web UI evaluation",
    period: "Jan 2026 – Present",
    points: [
      "Author and review coding-agent tasks and model responses against strict rubrics; 4.89/5 quality rating.",
      "Rank AI-generated websites side by side on layout, hierarchy, accessibility and usability, with evidence-based rationale.",
    ],
  },
  {
    role: "Product Engineer",
    company: "Ringover",
    note: "B2B SaaS, conversational AI · Atlanta, GA (Remote)",
    url: "https://www.ringover.com/",
    period: "Oct 2024 – Present",
    caseSlug: "ringover",
    points: [
      "Design and ship conversational AI features for Empower, a call intelligence platform for global sales teams: the Ask Empower LLM assistant, Call Studio, Pitch Room and an AI power dialer.",
      "Own features end to end across iOS, Android, Web and browser extensions, with a shared component library keeping every platform consistent.",
      "Built an integrations hub for CRMs and calendars, and rebuilt admin workflows for license management, user access and settings.",
      "Led product UX for onboarding, power dialers, call logs, analytics and in-call and post-call actions, then built them in code.",
    ],
  },
  {
    role: "Software Developer & Product Designer",
    company: "Wispel",
    note: "AI parallel dialer for B2B sales teams · Paris (Remote)",
    url: "https://wispel.app/",
    period: "Oct 2022 – Sep 2024",
    points: [
      "Early engineer on Wispel, a parallel dialer that connects outbound reps to live decision-makers, working directly with the founders from prototype to production.",
      "Built real-time calling, messaging and email on the Vonage SDK with React and Redux.",
      "Engineered Node.js, Express and MongoDB services on AWS, integrating Freshsales, GoHighLevel and Google APIs.",
      "Turned user and market research into rapid Next.js prototypes that set feature priorities.",
    ],
  },
];

export const ownProjects = [
  { name: "Strongroom", url: "https://strongroom.fynolabs.si/", text: "A finance app for India with a 3D vault interface, voice entry and statement import, on web, iPhone and Android." },
  { name: "AlloBlue", url: "https://alloblue.com/", text: "Co-founder. A business phone line for small US teams, with Eva, an AI receptionist for missed calls." },
  { name: "QriosX", url: "https://www.qriosx.com/", text: "AI coaching with grit-based challenges, journaling and learning dashboards." },
  { name: "LinkSaver", url: "https://www.linksaver.in/", text: "Resource manager in React and Go, with a Chrome extension." },
  { name: "Cognize", url: "http://cognize.live/", text: "Lightweight lead board with activity tracking and auto summaries." },
  { name: "Picstone", url: "https://picstone-generative-ai.vercel.app/", text: "AI story generator: 107K+ views, 11K+ users, Top 5 at a Gen-AI hackathon." },
];

export const skills = [
  { title: "Product design", items: ["Figma design systems", "UX for AI products", "Research", "Wireframes", "Prototypes", "Motion"] },
  { title: "Engineering", items: ["TypeScript", "React", "Next.js", "Node.js", "Python", "Go", "Supabase", "AWS", "Docker"] },
  { title: "AI evaluation", items: ["Terminal-Bench", "SWE-bench", "PaperBench", "Coding-agent tasks", "Deterministic tests", "RLHF"] },
  { title: "Program leadership", items: ["Project scoping", "Rubric & acceptance criteria", "Pilot-to-scale delivery", "Throughput tracking", "Hiring & vetting"] },
  { title: "Quality operations", items: ["Scored trials", "Peer review", "Calibration", "Final sign-off", "Failure analysis"] },
];

export const audiences = [
  { title: "Founders", text: "Building a first product." },
  { title: "Agencies", text: "Need development support." },
  { title: "AI labs & data partners", text: "Need benchmark-grade data." },
  { title: "Product teams", text: "Launching new features." },
];

export const process = [
  { when: "Day 1", title: "Free call or teardown", text: "Send a link or book 30 minutes. You get a one-page list of what to fix, keep or cut, free." },
  { when: "Within a week", title: "Fixed scope and price", text: "Deliverables, dates and price agreed in writing before any work starts." },
  { when: "Then", title: "Build, test, ship", text: "Working builds every few days, evals where AI is involved, and 30 days of support after launch." },
];

export const pricing = offers.map((o) => ({ name: o.name, text: o.text, price: o.price, unit: o.unit }));

/* Questions people ask before booking (home page + FAQ structured data). */
export const faqs = [
  { q: "What do I get for free before paying?", a: "A one-page teardown of your product, prototype or AI feature: what to keep, what to fix and what to cut. Send a link or book a 30-minute call. It is yours to keep, whether we work together or not." },
  { q: "I built my MVP with Lovable, Bolt or Cursor. Do I have to start over?", a: "Usually not. I review the code in the first week, keep what works and rebuild only the parts that will break with real users, such as sign-in, payments, data and speed." },
  { q: "What is an eval, and why does my AI feature need one?", a: "An eval is a set of real test cases with a clear pass or fail for each. It tells you whether a change made your AI feature better or worse before users find out. I write evaluation tasks that frontier AI labs accept, and I bring the same discipline to your product." },
  { q: "Are the prices really fixed?", a: "Yes. Scope, dates and price are agreed in writing before work starts. If you want more, I quote it separately; nothing is added silently." },
  { q: "How do you protect confidential work?", a: "I sign your NDA before seeing anything sensitive, never name clients in public, and work inside your repositories and tools when you prefer." },
  { q: "Can you both design and build?", a: "Yes. I design in Figma and build in React, Next.js, Node.js and Python, so nothing gets lost between design and code. I also ship to iPhone and Android from the same code." },
  { q: "Do you work with teams outside India?", a: "Yes. I work remotely with teams in the US, Europe and Asia, with overlap in US and European hours." },
  { q: "How fast can we start?", a: "Usually within a week of the first call. I reply to every message within one business day." },
];
