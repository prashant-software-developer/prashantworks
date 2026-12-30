import type { Project } from "./cases/types";

/**
 * Every project on the site, one row each. Content for each case page lives in src/data/cases/*.ts (keyed by slug).
 * Client names are anonymised; names kept are Prashant's own products, Figma Community files, names he already
 * published on the old site, and his employer (Ringover, shown as in-house work, not as a client).
 * AlloBlue and Wispel appear only as projects, never next to Ringover in the experience timeline.
 */

const ringoverScreens = [
  "3d9d18d252", "9407b11e74", "2965ee2ec3", "c717438967", "4c42fab2d3", "80fde30ec9", "58c63e47a1", "73604914cd", "f741156c2c", "6710b20da1",
  "98cce517ef", "21b4c918fe", "a9e1d1fc57", "748733035a", "9aab49f16f", "cdf36113ab", "6908b73265", "acffe91d7c", "edcba38d37",
  "e5ca6794e7", "95c6d5e3ee", "9889ee8f77", "21e1533cb2", "e501b9e167", "7b202b454a", "f54fc0e553", "259cef3128",
];

/** The concept collection's pictures: the hub first, then a few from each of the eight sets in the hub's order, then the phone views. */
const conceptScreens = [
  "concepts/hub",
  ...[
    "nadi", "sutra", "akasha", "kavacha", "dhyana", "prithvi", "nyaya", "vastu", "surya", "bodhi", "medha", "artha",
    "tara", "setu", "dvara", "deepa", "marga", "vayu", "lekha", "kala",
    "ganita", "mudra", "sampark", "granth",
    "ambara", "gati", "kendra", "bindu", "ketu", "shakha", "kunda", "vega",
    "paka", "jiva", "ojas", "sura", "shishu", "ratha", "svara", "sangraha",
    "vyuha", "ropana", "maricha", "vedha", "jagara", "srotas", "sthira", "kilaka",
    "vanya", "tikshna", "sarathi", "mela", "vihaga", "madhura", "matsya", "kandara",
    "hasta", "krama", "chhaya", "lochana", "bharika", "shyena", "halika", "sevaka",
  ].map((s) => `concepts/${s}`),
  "concept-phones",
];

export const projects: Project[] = [
  /* ---------- In-house (employment, not client work) ---------- */
  { slug: "ringover", title: "Ringover", short: "Conversational AI for sales teams", kind: "inhouse", category: "AI products", role: "Product engineer (in-house)", scope: ["Product thinking", "UX research", "Interaction design", "UI design", "Design system", "Front-end"], platforms: ["Web", "iOS", "Android", "Browser extension"], icon: "voice", cover: "98cce517ef", screens: ringoverScreens, featured: true },
  { slug: "wispel", title: "Wispel", short: "AI parallel dialer for sales teams", kind: "freelance", typeLabel: "Product & engineering", category: "SaaS", role: "Product design & engineering", scope: ["Product vision", "UI design", "Design system", "Front-end", "Back-end", "Marketing visuals"], platforms: ["Web", "Chrome extension"], icon: "phone", cover: "wispel/01", screens: ["wispel/01", "wispel/02", "d70b058239"] },

  /* ---------- Freelance & studio ---------- */
  { slug: "agentic-soc-platform", title: "Agentic SOC Platform", short: "AI agents for security operations", kind: "freelance", category: "AI products", role: "Product design", scope: ["Product strategy", "UX", "UI design", "Data visualisation", "Design system"], platforms: ["Web"], icon: "shield", cover: "923bbdccf8", screens: ["soc/02", "soc/03", "soc/04", "soc/05", "soc/06", "soc/07", "soc/08", "soc/09", "soc/10", "soc/11", "soc/12", "soc/14"], status: "Ongoing", featured: true, legacy: ["soc-intelligence"] },
  { slug: "ai-governance-console", title: "Vyuu", short: "AI governance console for employee AI use", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design", "Dashboards", "Design system"], platforms: ["Web"], icon: "lock", cover: "b79b757600", screens: ["03e0739881", "86f21f6255", "8d49bbd35d", "adf275f68e", "e2b743c3a2", "0bd906cedd", "c0154ee7d5", "e2f3adf00f", "5963b73c14", "3e0205aa76", "056e7855b2", "0afb6cb395", "4ffaf5b25b", "8cad804e35", "29e4a72af3", "4c9b21fdb1", "84eab9c945", "653d9b9741", "472e7317b4", "14a046e14a"], featured: true, legacy: ["vyuu-ai"] },
  { slug: "car-repair-booking-platform", title: "Car Repair Booking Platform", short: "Website and bookings admin", kind: "freelance", category: "Websites", role: "Product design", scope: ["Website UX", "UI design", "Admin dashboard", "Email templates"], platforms: ["Web"], icon: "car", cover: "car-repair/11", screens: ["car-repair/02", "car-repair/04", "car-repair/05", "car-repair/06", "car-repair/07", "car-repair/08", "car-repair/09", "car-repair/11", "car-repair/12", "car-repair/13"], featured: true },
  { slug: "ai-calls", title: "AI Calls", short: "Voice AI agent for calls", kind: "freelance", category: "AI products", role: "Design + development", scope: ["UX", "UI design", "Front-end", "Integrations"], platforms: ["Web"], icon: "voice", cover: "9f7513e0f4", screens: ["849e2df822", "f1aa2074e1", "7efa0cbaba", "9d33f3b05c", "4d23386204", "2dc72d5092"], legacy: ["ai-calls"] },
  { slug: "briefly", title: "Briefly", short: "AI meeting intelligence", kind: "freelance", category: "AI products", role: "Design + development", scope: ["UX", "UI design", "Front-end"], platforms: ["Web"], icon: "video", cover: "10689e8e3b", screens: ["10689e8e3b"] },
  { slug: "testguard", title: "TestGuard", short: "QA and release monitoring", kind: "freelance", category: "SaaS", role: "Design + development", scope: ["UX", "UI design", "Dashboards", "Front-end"], platforms: ["Web"], icon: "code", cover: "c1ba33ed1f", screens: ["c1ba33ed1f"] },
  { slug: "taskflow", title: "TaskFlow", short: "Collaborative task management", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "tasks", cover: "144a59afd1", screens: ["144a59afd1"] },
  { slug: "true-match", title: "True-Match", short: "Trust-first matchmaking app", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "heart", cover: "282e3bec6a", screens: ["282e3bec6a"] },
  { slug: "pocket", title: "Pocket", short: "Text to audiobook", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "book", cover: "9c0cd1eee0", screens: ["9c0cd1eee0"] },
  { slug: "prompt-enhancer", title: "Prompt Enhancer", short: "Context-aware prompt builder", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "spark", cover: "9b595a5c2e", screens: ["9b595a5c2e"] },
  { slug: "clinic-management-system", title: "Clinic Management System", short: "Appointments, patients and KPIs", kind: "freelance", category: "SaaS", role: "Design + development", scope: ["UX", "UI design", "Dashboards", "Front-end"], platforms: ["Web"], icon: "health", cover: "fcacbfe669", screens: ["fcacbfe669"] },
  { slug: "linkedin-lead-enricher", title: "LinkedIn Lead Enricher", short: "Prospect lists in seconds", kind: "freelance", category: "SaaS", role: "Design + development", scope: ["UX", "UI design", "Front-end", "Scraping pipeline"], platforms: ["Web"], icon: "search", cover: "cac02d8751", screens: ["cac02d8751"] },
  { slug: "psm-screening-platform", title: "PSM Screening Platform", short: "Smart intake and review", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design", "Forms", "Dashboards"], platforms: ["Web"], icon: "doc", cover: "a17c00f649", screens: ["a17c00f649"] },
  { slug: "hr-talk", title: "HR Talk", short: "Confidential chat with HR", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "chat", cover: "5fdf04a81d", screens: ["5fdf04a81d"] },
  { slug: "video-to-blog", title: "Video to Blog", short: "Transcribe, summarise, publish", kind: "freelance", category: "AI products", role: "Design + development", scope: ["UX", "UI design", "Front-end", "LLM pipeline"], platforms: ["Web"], icon: "video", cover: "9511c28f76", screens: ["9511c28f76"] },
  { slug: "careloop", title: "CareLoop", short: "UI kit for eldercare apps", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UI kit", "Mobile UI", "Accessibility"], platforms: ["iOS", "Android"], icon: "heart", cover: "192701f1a2", screens: ["192701f1a2"] },
  { slug: "smart-calendar", title: "Smart Calendar", short: "AI planning that learns you", kind: "freelance", category: "AI products", role: "Design + development", scope: ["UX", "UI design", "Front-end"], platforms: ["Web"], icon: "calendar", cover: "41a7fd7adc", screens: ["41a7fd7adc", "smart-calendar/01", "smart-calendar/02", "smart-calendar/03"] },
  { slug: "ai-cover-letter-generator", title: "AI Cover Letter Generator", short: "Tailored letters in seconds", kind: "freelance", category: "AI products", role: "Design + development", scope: ["UX", "UI design", "Front-end", "LLM prompts"], platforms: ["Web"], icon: "doc", cover: "bcd14b2df4", screens: ["bcd14b2df4"] },
  { slug: "safe-bump", title: "Safe Bump", short: "Pregnancy and new-mother app", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "baby", cover: "4208cde499", screens: ["4208cde499"] },
  { slug: "generative-ai-studio", title: "Generative AI Studio", short: "Create with AI, in one place", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "spark", screens: [] },
  { slug: "ai-insights-platform", title: "AI Insights Platform", short: "Answers from your data", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design", "Dashboards"], platforms: ["Web"], icon: "graph", screens: [] },
  { slug: "neurodivergent-ai-coaching", title: "AI Coaching for Neurodivergent People", short: "Calm, structured AI coaching", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "Accessibility", "UI design"], platforms: ["Web", "Mobile"], icon: "heart", screens: [] },
  { slug: "prompt-generator", title: "Prompt Generator", short: "Better prompts from a few answers", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "terminal", screens: [] },
  { slug: "promptspot", title: "PromptSpot", short: "Community for the best prompts", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design", "Community"], platforms: ["Web"], icon: "users", screens: [] },
  { slug: "ai-resume-builder", title: "AI Resume Builder", short: "A CV tailored to every job", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "doc", screens: [] },
  { slug: "automated-feedback-system", title: "Automated Feedback System", short: "AI feedback for learners", kind: "freelance", category: "AI products", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "cap", screens: [] },
  { slug: "private-messaging-app", title: "Private Messaging App", short: "Quiet, private conversations", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "chat", screens: [] },
  { slug: "executive-search-website", title: "Executive Search Website", short: "Recruiting firm website", kind: "freelance", category: "Websites", role: "Product design", scope: ["Website UX", "UI design", "Content structure"], platforms: ["Web"], icon: "users", screens: [] },
  { slug: "getleads", title: "GetLeads", short: "Lead generation workspace", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "megaphone", screens: [] },
  { slug: "callconnect", title: "CallConnect", short: "Cloud calling system", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "phone", screens: [] },
  { slug: "cold-email-outreach", title: "Cold Email Outreach Tool", short: "Campaigns that land in the inbox", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "mail", screens: [] },
  { slug: "tiksy", title: "TikSy", short: "Support ticketing system", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "ticket", screens: [] },
  { slug: "inventory-management-system", title: "Inventory Management System", short: "Stock, orders and suppliers", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design", "Dashboards"], platforms: ["Web"], icon: "box", screens: [] },
  { slug: "verification-portal", title: "Verification Portal", short: "B2B checks, done faster", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "shield", screens: [] },
  { slug: "patient-care-app", title: "Patient Care App", short: "Care that follows the patient", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "health", screens: [] },
  { slug: "school-erp", title: "School Management ERP", short: "One system for a whole school", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design", "Dashboards"], platforms: ["Web"], icon: "cap", screens: [] },
  { slug: "online-learning-platform", title: "Online Learning Platform", short: "Courses learners finish", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "book", screens: [] },
  { slug: "course-marketplace", title: "Course Marketplace", short: "Find the right course fast", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "cap", screens: [] },
  { slug: "education-landing-page", title: "Educational Institution Landing Page", short: "Admissions-first website", kind: "freelance", category: "Websites", role: "Product design", scope: ["Landing page", "UI design", "Copy structure"], platforms: ["Web"], icon: "cap", screens: [] },
  { slug: "coding-bootcamp-landing", title: "Coding Bootcamp Landing Page", short: "Turn visitors into learners", kind: "freelance", category: "Websites", role: "Product design", scope: ["Landing page", "UI design"], platforms: ["Web"], icon: "code", screens: [] },
  { slug: "sih-2024", title: "Smart India Hackathon 2024", short: "Hackathon prototype", kind: "freelance", category: "SaaS", role: "Product design", scope: ["Rapid prototyping", "UI design"], platforms: ["Web"], icon: "star", screens: [] },
  { slug: "personal-finance-app", title: "Personal Finance App", short: "Money, made calm", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "money", screens: [] },
  { slug: "ecommerce-app", title: "E-Commerce App", short: "Browse, buy, track", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "cart", screens: [] },
  { slug: "software-agency-website", title: "Software Agency Website", short: "A studio site that sells", kind: "freelance", category: "Websites", role: "Product design", scope: ["Website UX", "UI design", "Brand"], platforms: ["Web"], icon: "layout", screens: [] },
  { slug: "social-gaming-app", title: "Social Gaming App", short: "Play together, stay together", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "game", screens: [] },
  { slug: "restaurant-reservations-app", title: "Restaurant Reservations App", short: "A table in three taps", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "food", screens: [] },
  { slug: "local-marketplace-app", title: "Local Marketplace App", short: "Buy and sell nearby", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "cart", screens: [] },
  { slug: "travel-app-onboarding", title: "Travel App Onboarding", short: "First five minutes, done right", kind: "freelance", category: "Mobile apps", role: "Product design", scope: ["Onboarding UX", "UI design", "Mobile"], platforms: ["iOS", "Android"], icon: "plane", screens: [] },
  { slug: "crowdfunding-platform", title: "Crowdfunding Platform", short: "Back ideas you believe in", kind: "freelance", category: "SaaS", role: "Product design", scope: ["UX", "UI design"], platforms: ["Web"], icon: "money", screens: [] },
  { slug: "coaching-landing-page", title: "Coaching Landing Page", short: "From visitor to booked call", kind: "freelance", category: "Websites", role: "Product design", scope: ["Landing page", "UI design", "Conversion"], platforms: ["Web"], icon: "megaphone", screens: [] },
  { slug: "hero-section-explorations", title: "Hero Section Explorations", short: "Ten ways to open a website", kind: "freelance", category: "Websites", role: "Product design", scope: ["Visual design", "Layout"], platforms: ["Web"], icon: "layout", screens: [] },

  /* ---------- Own products ---------- */
  { slug: "strongroom", title: "Strongroom", short: "A money book for India, with voice entry", kind: "own", category: "Mobile apps", role: "Design + development", scope: ["Product", "UX", "UI design", "3D interface", "React", "Supabase", "iOS and Android"], platforms: ["Web", "iOS", "Android"], icon: "money", cover: "strongroom-cover", screens: ["strongroom/02", "strongroom/03", "strongroom/04", "strongroom/05", "strongroom/06", "strongroom/07", "strongroom/08", "strongroom/01"], status: "Live on the web", featured: true },
  { slug: "alloblue", title: "AlloBlue", short: "Business phone with an AI receptionist", kind: "own", category: "AI products", role: "Co-founder", scope: ["Product", "AI receptionist", "UX", "Pricing"], platforms: ["Web"], icon: "phone", screens: [], status: "Co-founded · Live" },
  { slug: "qriosx", title: "QriosX", short: "AI career growth companion", kind: "own", category: "AI products", role: "Design + development", scope: ["Product", "UX", "UI design", "Design system", "Front-end"], platforms: ["Web"], icon: "spark", cover: "14ea830a66", screens: ["10443a3814", "9fbde4bde5", "1f466df2b8", "0fae3984cf", "e71c65c0cb", "49b766aa43"], featured: true, legacy: ["qrios-x"] },
  { slug: "linksaver", title: "LinkSaver", short: "Smart resource manager", kind: "own", category: "SaaS", role: "Design + development", scope: ["Product", "UX", "UI design", "React", "Go back-end", "Chrome extension"], platforms: ["Web", "Chrome extension"], icon: "link", cover: "4619e38d1d", screens: ["4619e38d1d"] },
  { slug: "cognize", title: "Cognize", short: "Lightweight lead board", kind: "own", category: "SaaS", role: "Design + development", scope: ["Product", "UX", "UI design", "Front-end"], platforms: ["Web"], icon: "users", cover: "edfbf3a9f7", screens: ["edfbf3a9f7"] },
  /* ---------- Design concepts (self-initiated at FynoLabs; the 154 sites themselves are listed in src/data/concepts.ts) ---------- */
  { slug: "concept-sites", title: "FynoLabs Concepts", short: "154 concept product sites", kind: "concept", category: "Websites", role: "Design + development", scope: ["Art direction", "Web design", "3D imagery", "Motion", "Front-end"], platforms: ["Web"], icon: "layout", cover: "concepts/hub", screens: conceptScreens, status: "154 sites live" },

  { slug: "picstone", title: "Picstone", short: "AI story generator", kind: "own", category: "AI products", role: "Design + development", scope: ["Product", "UX", "UI design", "Front-end", "LLM prompts"], platforms: ["Web"], icon: "book", cover: "picstone-cover", screens: ["picstone-cover"] },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/**
 * Client projects without screens are listed in the archive only, with no case page:
 * nothing is published as a full write-up until it has real screens and Prashant has checked the facts.
 * To promote one, add its screens (and check its case text in src/data/cases/) and remove its redirect in vercel.json.
 */
export const hasPage = (p: Project) => !(p.kind === "freelance" && p.screens.length === 0);
export const caseProjects = projects.filter(hasPage);
export const archiveProjects = projects.filter((p) => !hasPage(p));
