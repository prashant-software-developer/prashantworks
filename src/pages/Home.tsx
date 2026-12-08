import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Blueprint, ChatArt, IllustratedSteps, ReviewArt, StackArt } from "../components/Art";
import { BookButton, Closing, Reassure, SectionHead } from "../components/Layout";
import { Glyph } from "../components/Glyphs";
import { useTitle } from "../components/useTitle";
import type { IconKey } from "../data/cases/types";
import { contact, faqs, offers, forWho } from "../data/site";
import { caseProjects, projects } from "../data/projects";
import { Img } from "../components/Shot";
import { ProjectCard } from "../components/ProjectCard";
import { Testimonials } from "../components/Testimonials";

/*
 * Page plan (Nov 2026 repositioning: AI prototypes into products people trust):
 *  1. Hero: the promise, one button, three proof numbers, and Strongroom live as the picture.
 *  2. Who it's for.
 *  3. Three fixed offers, each with a price, a timeline and its own booking topic.
 *  4. Why me: the three things nobody else in this niche can show together.
 *  6. Work: four projects, screens do the talking.
 *  7. After you book: what happens, so the call feels safe.
 *  8. Questions people ask before booking.
 *  9. One last button.
 */

const trust: { label: string; icon: IconKey }[] = [
  { label: "Founders with an AI prototype", icon: "spark" },
  { label: "B2B SaaS teams", icon: "layout" },
  { label: "Design and dev agencies", icon: "users" },
  { label: "AI labs, via FynoLabs", icon: "agent" },
];

const ART = { review: ReviewArt, stack: StackArt, chat: ChatArt };

const why = [
  { icon: "agent" as IconKey, title: "I know how models fail", text: "I write evaluation tasks for frontier AI labs: 45 of my 50 Terminal-Bench tasks were accepted. I design your AI feature for the moments it is wrong, and test it before users do." },
  { icon: "code" as IconKey, title: "Design and code, one person", text: "Figma to React, Node and Python, and out to iPhone and Android from the same code. Nothing gets lost between a designer, a developer and a QA vendor." },
  { icon: "shield" as IconKey, title: "Proof you can click", text: "Strongroom, my own finance app, is live with sign-in, statement import, voice entry and 28 security checks. Your product gets the same standard." },
];


const after = [
  { when: "Day 1", title: "Free 30-minute call", text: "Your product, your users and what is breaking. My honest view, even if it is \"don't build this yet\"." },
  { when: "Within 48 hours", title: "Free teardown", text: "A one-page list of what to keep, fix and cut, yours to keep either way." },
  { when: "Then", title: "Fixed price, in writing", text: "Scope, dates and price agreed before any work starts. Nothing added silently." },
];

const heroProof = [
  { value: "22+", label: "products shipped" },
  { value: "45/50", label: "Terminal-Bench tasks accepted" },
  { value: "98%", label: "delivered on time" },
];

/* Real proof instead of abstract art: Strongroom, live, with the checks it shipped with (all from its own test notes). */
const shipChecks = ["62 unit tests passing", "28 security checks", "Phone-first, from 320 px wide"];

function HeroShowcase() {
  return (
    <figure className="relative mx-auto flex max-w-[620px] flex-col sm:block sm:pb-28 lg:ml-auto">
      <Link to="/work/strongroom" className="group block">
        <div className="overflow-hidden rounded-[10px] border border-black/10 bg-[#0b0c0f] shadow-[0_40px_80px_-40px_rgba(20,24,40,0.55)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="ml-3 truncate rounded bg-white/[0.06] px-3 py-1 font-mono text-[0.68rem] text-white/60">strongroom.fynolabs.si</span>
          </div>
          <Img id="strongroom/02" alt="Strongroom home screen: a vault door opening on the total balance" sizes="(min-width: 1024px) 40vw, 92vw" loading="eager" className="block aspect-[16/9] w-full object-cover object-top" />
        </div>
      </Link>
      <div className="relative mt-4 border bg-background p-4 shadow-[0_24px_48px_-28px_rgba(20,24,40,0.45)] sm:absolute sm:-left-6 sm:bottom-0 sm:mt-0 sm:w-[16.5rem] sm:p-5">
        <p className="eyebrow text-[0.625rem]">Before launch</p>
        <ul className="mt-3 space-y-2">
          {shipChecks.map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-small">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[3px] h-3.5 w-3.5 shrink-0 text-primary"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" /></svg>
              {c}
            </li>
          ))}
        </ul>
        <Link to="/work/strongroom" className="mt-4 block border-t pt-3 text-small text-muted-foreground hover:text-foreground">
          Strongroom, my own finance app. <span className="text-primary">Case study &rarr;</span>
        </Link>
      </div>
      <div className="order-first mb-3 flex items-center gap-2 self-start border bg-background px-3 py-2 text-[0.75rem] shadow-[0_16px_32px_-20px_rgba(20,24,40,0.4)] sm:absolute sm:-right-4 sm:-top-4 sm:mb-0">
        <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-[#16a34a] opacity-60 motion-safe:animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#16a34a]" /></span>
        Live on web · iPhone &amp; Android builds
      </div>
    </figure>
  );
}

/** The month the hero says I'm booking: this month, or next month once we're past the 20th. */
const monthToBook = (d = new Date()) => {
  const m = new Date(d.getFullYear(), d.getMonth() + (d.getDate() > 20 ? 1 : 0), 1);
  return m.toLocaleString("en-GB", { month: "long" });
};

export default function Home() {
  const [bookingMonth, setBookingMonth] = useState(() => monthToBook());
  useEffect(() => setBookingMonth(monthToBook()), []);
  useTitle("", "I turn AI prototypes into products people trust: fixed-price AI reliability audits, prototype-to-production builds and AI feature sprints. Start with a free teardown.");
  // The four strongest projects, all with real product shots.
  // A plain app screen on every card, framed on the grey panel: the two dark screens share the top row.
  const picks = [
    { slug: "strongroom", image: "strongroom/02" },
    { slug: "agentic-soc-platform", image: "soc/02" },
    { slug: "ai-governance-console", image: "86f21f6255" },
    { slug: "qriosx", image: "e71c65c0cb" },
  ].flatMap(({ slug, image }) => {
    const p = projects.find((x) => x.slug === slug);
    return p ? [{ p, image }] : [];
  });

  return (
    <>
      {/* 1. Hero */}
      <section className="overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full bg-primary opacity-50 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 bg-primary" />
              </span>
              Booking {bookingMonth} projects
            </p>
            <h1 className="mt-7 text-[2.6rem] font-light leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[3.6rem] 2xl:text-[4.4rem]">
              I turn AI prototypes into products <span className="text-primary">people&nbsp;trust.</span>
            </h1>
            <p className="mt-7 max-w-xl text-body-lg text-muted-foreground lg:text-xl lg:leading-relaxed">
              I design, build and test AI products. I also write evaluation tasks that frontier AI labs accept, so your product is built for the moments the model gets it wrong.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <BookButton label="Book a free 30-min call" />
              <a href="#offers" className="text-link text-muted-foreground hover:text-foreground">
                See the offers
              </a>
            </div>
            <Reassure className="mt-4" />
            <ul className="mt-10 grid max-w-xl grid-cols-3 border-t pt-6">
              {heroProof.map((h, i) => (
                <li key={h.label} className={i ? "border-l pl-4 sm:pl-6" : "pr-4"}>
                  <p className="text-2xl font-light tracking-tight tabular-nums sm:text-3xl">{h.value}</p>
                  <p className="mt-1 text-[0.75rem] leading-snug text-muted-foreground sm:text-small">{h.label}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* 2. Trust */}
      <section aria-label="Who I build for" className="border-y">
        <div className="wrap flex flex-col gap-4 py-8 lg:flex-row lg:items-center lg:gap-16">
          <p className="eyebrow shrink-0">Building for</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-3">
            {trust.map((t) => (
              <li key={t.label} className="flex items-center gap-3 text-body-lg font-light text-foreground/70">
                <Glyph icon={t.icon} className="h-5 w-5 text-foreground/60" />
                {t.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Offers */}
      <section id="offers" className="section-y scroll-mt-20">
        <div className="wrap">
          <SectionHead
            eyebrow="Three ways to work together"
            heading={<>Fixed scope, <span className="text-primary">fixed price.</span></>}
            aside="Every engagement starts with a free 30-minute call or a one-page teardown, so you can judge the work before paying for it."
          />
          <div className="mt-20 grid gap-8 md:mt-28 lg:mt-32 lg:grid-cols-3 lg:gap-8">
            {offers.map((o) => {
              const Drawing = ART[o.art];
              const featured = "featured" in o && o.featured;
              return (
                <Link key={o.id} to={`/book?topic=${o.id}`} className={`group flex flex-col border transition-colors duration-300 hover:border-foreground/30 ${featured ? "border-primary" : ""}`}>
                  <Blueprint className="h-48 border-b px-8">
                    <Drawing className="h-full max-h-40 w-full max-w-[15rem]" />
                  </Blueprint>
                  <div className="flex flex-1 flex-col p-8 md:p-10">
                    <p className="eyebrow">{o.name}</p>
                    <h3 className="mt-5 text-2xl font-light tracking-tight">{o.title}</h3>
                    <p className="mt-2 text-small text-muted-foreground">{forWho(o.who)}</p>
                    <p className="mt-5 flex-1 text-muted-foreground">{o.short}</p>
                    <p className="mt-8 border-t pt-6">
                      <span className="text-3xl font-light tracking-tight">{o.price}</span>{" "}
                      <span className="whitespace-nowrap text-small text-muted-foreground">{o.unit}</span>
                    </p>
                    <span className="mt-6 font-medium text-primary underline-offset-4 group-hover:underline">{o.cta}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t pt-8 text-small text-muted-foreground md:flex-row md:justify-between">
            <p>Starting from an idea? Design sprint $2,000 · MVP sprint $3,000. <Link to="/services" className="text-foreground underline underline-offset-4 hover:text-primary">See all services</Link>.</p>
            <p>Running an AI training programme? <a href={contact.fynolabs} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">That&rsquo;s FynoLabs</a>.</p>
          </div>
        </div>
      </section>

      {/* 4. Why me */}
      <section className="section-y border-t">
        <div className="wrap">
          <SectionHead eyebrow="Why me" heading={<>Built by someone who <span className="text-primary">tests models.</span></>} aside="Most freelancers can build an AI feature. Few can tell you how it will fail." />
          <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-3 lg:gap-x-14">
            {why.map((w) => (
              <div key={w.title} className="border-t pt-8">
                <Glyph icon={w.icon} className="h-6 w-6 text-primary" />
                <h3 className="mt-6 text-2xl font-light tracking-tight">{w.title}</h3>
                <p className="mt-4 text-muted-foreground">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Work */}
      <section className="section-y">
        <div className="wrap">
          <SectionHead eyebrow="Selected work" heading={<>Products I've <span className="text-primary">shipped</span></>} aside="A finance app I built myself, AI agents for security teams, an AI governance console and an AI career coach." />
          <div className="mt-20 grid gap-x-12 gap-y-20 lg:gap-x-20 lg:gap-y-28 md:mt-28 lg:mt-32 md:grid-cols-2">
            {picks.map(({ p, image }) => <ProjectCard key={p.slug} p={p} image={image} />)}
          </div>
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/work" className="btn-ghost">See all {caseProjects.length} case studies</Link>
            <Link to="/gallery" className="text-link text-muted-foreground hover:text-foreground">Gallery</Link>
          </div>
        </div>
      </section>

      {/* 6b. Client quotes (only approved ones) */}
      <Testimonials />

      {/* 7. After you book */}
      <section className="section-y border-t">
        <div className="wrap">
          <SectionHead eyebrow="After you book" heading={<>No surprises, <span className="text-primary">from day one.</span></>} />
          <div className="mt-20 md:mt-28">
            <IllustratedSteps steps={after} />
          </div>
        </div>
      </section>

      {/* 8. Questions */}
      <section className="section-y border-t">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-x-20">
          <div className="lg:col-span-5">
            <p className="eyebrow">Questions</p>
            <h2 className="h-section mt-8">Before you <span className="text-primary">book.</span></h2>
            <p className="mt-6 max-w-sm text-muted-foreground">
              Something else? <a href={`mailto:${contact.email}`} className="text-foreground underline underline-offset-4 hover:text-primary">Email me</a>.
            </p>
          </div>
          <div className="border-t lg:col-span-7">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-body-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-foreground" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-foreground transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-xl pb-6 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Last call */}
      <Closing />
    </>
  );
}
