/** Titles and descriptions for the fixed pages. Kept small so every page can use it without loading case studies. */
export const NAME = "Prashant Kumar Singh";
export const ORIGIN = "https://www.prashantworks.com";
const T = (t: string) => `${t} · ${NAME}`;

export const staticMeta: Record<string, { title: string; description: string }> = {
  "/": { title: `AI Prototype to Production · ${NAME}`, description: "I turn AI prototypes into products people trust: AI reliability audits from $1,500, prototype-to-production builds and AI feature sprints. Free teardown first." },
  "/work": { title: T("Product Design Case Studies"), description: "Product design and development case studies: a finance app, AI agents for security, conversational AI, SaaS dashboards and mobile apps. The problem, the decisions and what shipped." },
  "/services": { title: T("AI Audit, Prototype to Production & AI Features"), description: "Fixed-price AI reliability audit ($1,500), prototype-to-production builds for Lovable, Bolt and Cursor MVPs, and AI feature sprints. Free one-page teardown first." },
  "/ai-training": { title: T("AI Training Data, Benchmark Tasks & Evaluation"), description: "Benchmark-grade AI training data for labs and data partners: coding tasks, evaluation and RLHF, reviewed in four gates. 90% acceptance. Free 48-hour task review, then a 10-task paid pilot." },
  "/about": { title: T("About"), description: "Prashant Kumar Singh: product engineer at Ringover and founder of FynoLabs. I design and build AI products end to end, including Strongroom, my own finance app. Experience, projects and skills." },
  "/gallery": { title: T("UI Design Gallery"), description: "A gallery of product screens: SaaS dashboards, AI tools, mobile apps and landing pages designed by freelance product designer Prashant Kumar Singh." },
  "/blog": { title: T("Blog: AI Products & AI Training Data"), description: "Short, sourced write-ups on building AI products and benchmark-grade AI training data. The full version of every post on X, Threads and Instagram, with sources." },
  "/book": { title: T("Book a Free 30-Minute Call"), description: "Book a free 30-minute call with Prashant Kumar Singh about your AI prototype, product or feature. You leave with a one-page teardown and a clear next step." },
};
