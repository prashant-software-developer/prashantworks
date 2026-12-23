import { useState } from "react";
import { Link } from "react-router-dom";
import { Closing, Filters, SectionHead } from "../components/Layout";
import { Shot } from "../components/Shot";
import { useTitle } from "../components/useTitle";
import type { Category } from "../data/cases/types";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { Glyph } from "../components/Glyphs";
import { ConceptGrid } from "../components/Concepts";
import { concepts } from "../data/concepts";

const filters: ("All" | Category)[] = ["All", "AI products", "SaaS", "Mobile apps", "Websites"];
const ARCHIVE_FIRST = 12;

export default function Work() {
  useTitle("Product design case studies", "Product design and development case studies: a finance app, AI agents for security teams, conversational AI, SaaS dashboards and mobile apps, by product engineer Prashant Kumar Singh.");
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const inhouse = projects.filter((p) => p.kind === "inhouse");
  // Client work with real screens gets a card; the rest are written up without screens and listed compactly.
  const freelance = projects.filter((p) => p.kind === "freelance" && p.screens.length > 0);
  const more = projects.filter((p) => p.kind === "freelance" && p.screens.length === 0);
  const own = projects.filter((p) => p.kind === "own");
  const list = freelance.filter((p) => f === "All" || p.category === f);
  const shownFilters = filters.filter((x) => x === "All" || freelance.some((p) => p.category === x));
  const archiveCats = filters.filter((x) => x === "All" || more.some((p) => p.category === x));
  const [af, setAf] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState(false);
  const archive = more.filter((p) => af === "All" || p.category === af);

  return (
    <>
      <section className="pb-12 pt-20 md:pt-28">
        <div className="wrap">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-20">
            <div className="lg:col-span-8">
              <p className="eyebrow">Work</p>
              <h1 className="display mt-8">
                Products, <span className="text-primary">shipped.</span>
              </h1>
            </div>
            <p className="max-w-xl self-end text-body-lg text-muted-foreground lg:col-span-4 lg:text-xl lg:leading-relaxed">
              My own products, client work, concept sites and in-house work. Each case study shows the problem, the decisions I made and what shipped.
            </p>
          </div>
        </div>
      </section>

      {/* Own products */}
      <section className="pb-24 pt-8 md:pb-32">
        <div className="wrap">
          <SectionHead eyebrow="Own products" heading={<>Built and run <span className="text-primary">by me</span></>} aside="Products I designed, built and launched myself, or as a co-founder. The best proof that I can take something from idea to live." />
          <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-10 md:gap-y-20 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24">
            {own.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* Freelance */}
      <section className="section-y border-t">
        <div className="wrap">
          <SectionHead
            eyebrow="Freelance & studio"
            heading={<>Client and studio <span className="text-primary">projects</span></>}
            aside="Products I designed and built for founders, agencies and product teams. Client names stay private; the work speaks for itself."
          />
          <div className="mt-12">
            <Filters
              label="Filter client projects"
              value={f}
              onChange={setF}
              items={shownFilters.map((x) => ({ key: x, label: x, count: freelance.filter((p) => x === "All" || p.category === x).length }))}
            />
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-10 md:gap-y-20 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24">
            {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* Concept sites: live product pages for made-up companies, in five sets. Each card opens the site itself. */}
      <section className="section-y border-t" id="concepts">
        <div className="wrap">
          <SectionHead
            eyebrow="Concept sites"
            heading={<>{concepts.length} concept sites, <span className="text-primary">all live</span></>}
            aside={<>Five sets, each with its own look: modelled in 3D, lit like film, painted like marble, drawn in halftone and printed in two inks. Each is a full product page for a company that does not exist, designed, written and built at FynoLabs, my studio. Every card opens the live site. <Link to="/work/concept-sites" className="text-foreground underline underline-offset-4 hover:text-primary">How they were made</Link>.</>}
          />
          <div className="mt-12">
            <ConceptGrid />
          </div>
        </div>
      </section>

      {/* The archive: projects without screens, listed in brief with a category filter (no case pages). */}
      {more.length > 0 && (
        <section className="section-y border-t">
          <div className="wrap">
            <SectionHead
              eyebrow="The archive"
              heading={<>{more.length} more projects, <span className="text-primary">in brief</span></>}
              aside={<>Earlier and smaller work, mostly designed in Figma, listed without screens or write-ups. Want to see one? <Link to="/book" className="text-foreground underline underline-offset-4 hover:text-primary">Book a free call</Link> and I'll walk you through the file.</>}
            />
            <div className="mt-12">
              <Filters
                label="Filter the archive"
                value={af}
                onChange={(c) => { setAf(c); setOpen(false); }}
                items={archiveCats.map((c) => ({ key: c, label: c, count: c === "All" ? more.length : more.filter((p) => p.category === c).length }))}
              />
            </div>
            <ul className="mt-12 grid gap-x-14 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((p, i) => (
                <li key={p.slug} className={!open && i >= ARCHIVE_FIRST ? "hidden" : ""}>
                  <div className="flex gap-4 border-t py-7">
                    <Glyph icon={p.icon} className="mt-1 h-5 w-5 shrink-0 text-primary/70" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body-lg leading-snug">{p.title}</span>
                      <span className="mt-1.5 block text-small text-muted-foreground">{p.short}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            {archive.length > ARCHIVE_FIRST && (
              <div className="mt-14 flex justify-center">
                <button onClick={() => setOpen((v) => !v)} className="btn-ghost">
                  {open ? "Show fewer" : `Show all ${archive.length} projects`}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* In-house */}
      <section className="section-y border-t bg-[hsl(225_20%_98.5%)]">
        <div className="wrap">
          <SectionHead eyebrow="In-house" heading={<>Product work <span className="text-primary">inside a team</span></>} aside="My full-time role, kept separate from client work: the design thinking behind a product used every day." />
          <div className={`mt-16 grid gap-10 lg:gap-12 ${inhouse.length > 1 ? "lg:grid-cols-2" : "lg:max-w-[58rem]"}`}>
            {inhouse.map((p) => (
              <Link key={p.slug} to={`/work/${p.slug}`} className="group grid gap-6 border bg-background p-8 transition-colors hover:border-foreground/30 md:grid-cols-2 md:p-10 md:gap-10">
                {p.cover && <Shot id={p.cover} alt={`${p.title}: ${p.short}`} sizes="(min-width: 1024px) 25vw, 90vw" />}
                <div className="flex flex-col">
                  <p className="eyebrow">In-house · {p.role.replace(" (in-house)", "")}</p>
                  <h3 className="mt-4 text-3xl font-light tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.short}</p>
                  <span className="mt-auto flex items-center justify-between border-t pt-5 text-small">
                    Read the case study
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
