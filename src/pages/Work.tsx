import { useState } from "react";
import { Link } from "react-router-dom";
import { Closing, SectionHead } from "../components/Layout";
import { Shot } from "../components/Shot";
import { useTitle } from "../components/useTitle";
import type { Category } from "../data/cases/types";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { Glyph } from "../components/Glyphs";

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
              My own products, client work and in-house work. Each case study shows the problem, the decisions I made and what shipped.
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
          <div className="flex flex-col gap-6 border-b pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Freelance & studio</p>
              <h2 className="mt-4 text-3xl font-light tracking-tight">Client and studio projects <span className="text-muted-foreground">· {freelance.length}</span></h2>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-3" role="tablist" aria-label="Filter projects">
              {shownFilters.map((x) => (
                <button
                  key={x}
                  role="tab"
                  aria-selected={f === x}
                  onClick={() => setF(x)}
                  className={`text-eyebrow uppercase transition-colors ${f === x ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {x} <span className="text-muted-foreground">{freelance.filter((p) => x === "All" || p.category === x).length}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-10 md:gap-y-20 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24">
            {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* The archive: projects written up without screens, as small drawn tiles with a category filter. */}
      {more.length > 0 && (
        <section className="section-y border-t">
          <div className="wrap">
            <SectionHead
              eyebrow="The archive"
              heading={<>{more.length} more projects, <span className="text-primary">in brief.</span></>}
              aside="Earlier and smaller work, written up without screens. Pick one and ask me about it on a call: I can walk you through the thinking."
            />
            <div role="tablist" aria-label="Filter the archive" className="mt-14 flex flex-wrap gap-2">
              {archiveCats.map((c) => {
                const n = c === "All" ? more.length : more.filter((p) => p.category === c).length;
                const on = af === c;
                return (
                  <button key={c} role="tab" aria-selected={on} onClick={() => { setAf(c); setOpen(false); }}
                    className={`border px-4 py-2 text-small transition-colors ${on ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:border-foreground/40 hover:text-foreground"}`}>
                    {c} <span className={on ? "text-background/60" : "text-muted-foreground/60"}>{n}</span>
                  </button>
                );
              })}
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-px border bg-border md:grid-cols-3 lg:grid-cols-4">
              {archive.map((p, i) => (
                <li key={p.slug} className={`bg-background ${!open && i >= ARCHIVE_FIRST ? "hidden" : ""}`}>
                  <Link to={`/work/${p.slug}`} className="group relative flex h-full flex-col p-5 transition-colors hover:bg-[hsl(225_20%_98%)] md:p-6">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="flex items-start justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border border-primary/25 bg-[hsl(225_20%_97%)] transition-colors duration-300 group-hover:border-primary group-hover:bg-background">
                        <Glyph icon={p.icon} className="h-5 w-5 text-primary" />
                      </span>
                      <span className="font-mono text-[0.65rem] tracking-wider text-muted-foreground/60">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-6 text-base leading-snug group-hover:text-primary md:text-lg">{p.title}</h3>
                    <p className="mt-1.5 text-small text-muted-foreground">{p.short}</p>
                    <p className="eyebrow mt-auto flex items-center justify-between pt-6 text-[0.6rem]">
                      {p.category}
                      <span aria-hidden="true" className="text-sm text-muted-foreground/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary">&rarr;</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            {archive.length > ARCHIVE_FIRST && (
              <div className="mt-10 flex justify-center">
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
          <SectionHead eyebrow="In-house" heading={<>Product work <span className="text-primary">inside a team</span></>} aside="My full-time roles, kept separate from client work: the design thinking behind products used every day." />
          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-12">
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
