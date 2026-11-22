import { useState } from "react";
import { Link } from "react-router-dom";
import { Closing, SectionHead } from "../components/Layout";
import { Shot } from "../components/Shot";
import { useTitle } from "../components/useTitle";
import type { Category, IconKey } from "../data/cases/types";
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
                  <Link to={`/work/${p.slug}`} className="group flex h-full flex-col p-5 transition-colors hover:bg-[hsl(225_20%_98%)] md:p-6">
                    <ArchiveFrame category={p.category} icon={p.icon} n={i + 1} />
                    <p className="eyebrow mt-4 text-[0.6rem]">{p.category}</p>
                    <h3 className="mt-1.5 text-base leading-snug group-hover:text-primary md:text-lg">{p.title}</h3>
                    <p className="mt-1 text-small text-muted-foreground">{p.short}</p>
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

/* A tiny wireframe per kind of project: a phone, a browser, an app window or an AI node graph, with the project's icon inside. */
function ArchiveFrame({ category, icon, n }: { category: Category; icon: IconKey; n: number }) {
  const mark = (
    <span className="relative z-10 flex h-10 w-10 items-center justify-center border border-primary/30 bg-background transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary md:h-11 md:w-11">
      <Glyph icon={icon} className="h-5 w-5 text-primary md:h-6 md:w-6" />
    </span>
  );
  const line = "block h-1 bg-foreground/10";
  let body: JSX.Element;
  if (category === "Mobile apps") {
    body = (
      <div className="flex h-[86%] aspect-[9/16] flex-col items-center border border-foreground/25 bg-background px-1.5 pt-1.5 transition-transform duration-300 group-hover:-rotate-3">
        <span className="h-1 w-5 rounded-full bg-foreground/15" />
        <div className="flex flex-1 items-center">{mark}</div>
        <span className="mb-1.5 h-0.5 w-6 rounded-full bg-foreground/20" />
      </div>
    );
  } else if (category === "Websites") {
    body = (
      <div className="flex h-[78%] w-[72%] flex-col border border-foreground/25 bg-background transition-transform duration-300 group-hover:-translate-y-1">
        <div className="flex items-center gap-1 border-b border-foreground/15 px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-foreground/20" /><span className="h-1.5 w-1.5 rounded-full bg-foreground/20" /><span className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
          <span className="ml-2 h-1.5 flex-1 bg-foreground/10" />
        </div>
        <div className="flex flex-1 items-center gap-3 px-3">
          {mark}
          <div className="flex flex-1 flex-col gap-1.5"><span className={`${line} w-full`} /><span className={`${line} w-3/4`} /><span className="mt-1 block h-2 w-8 bg-primary/25" /></div>
        </div>
      </div>
    );
  } else if (category === "SaaS") {
    body = (
      <div className="flex h-[78%] w-[76%] border border-foreground/25 bg-background transition-transform duration-300 group-hover:-translate-y-1">
        <div className="flex w-[24%] flex-col gap-1.5 border-r border-foreground/15 p-2">
          <span className="block h-1 w-full bg-primary/40" /><span className={`${line} w-4/5`} /><span className={`${line} w-full`} /><span className={`${line} w-3/5`} />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2 p-2.5">
          <div className="flex items-center gap-2.5">{mark}<span className={`${line} flex-1`} /></div>
          <div className="flex items-end gap-1"><span className="block h-2 w-2.5 bg-foreground/10" /><span className="block h-3.5 w-2.5 bg-foreground/10" /><span className="block h-2.5 w-2.5 bg-foreground/10" /><span className="block h-5 w-2.5 bg-primary/30" /></div>
        </div>
      </div>
    );
  } else {
    /* AI products: the icon as a node in a small graph */
    body = (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg aria-hidden="true" viewBox="0 0 160 90" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <g className="stroke-primary/30" strokeWidth="1" strokeDasharray="3 3" fill="none" vectorEffect="non-scaling-stroke">
            <path d="M80 45 L28 20" /><path d="M80 45 L30 70" /><path d="M80 45 L132 22" /><path d="M80 45 L130 68" />
          </g>
        </svg>
        {[["left-[17%] top-[22%]"], ["left-[18%] top-[78%]"], ["left-[82%] top-[24%]"], ["left-[81%] top-[75%]"]].map(([pos], k) => (
          <span key={k} className={`absolute ${pos} h-2 w-2 -translate-x-1/2 -translate-y-1/2 border border-primary/50 bg-background transition-colors duration-300 group-hover:bg-primary`} />
        ))}
        {mark}
      </div>
    );
  }
  return (
    <div className="relative flex aspect-[4/3] sm:aspect-[16/9] items-center justify-center overflow-hidden border bg-[hsl(225_20%_97%)] [background-image:linear-gradient(hsl(225_15%_91%)_1px,transparent_1px),linear-gradient(90deg,hsl(225_15%_91%)_1px,transparent_1px)] [background-size:16px_16px]">
      {body}
      <span className="absolute left-2 top-1.5 hidden font-mono sm:block text-[0.6rem] tracking-wider text-muted-foreground/70">{String(n).padStart(2, "0")}</span>
    </div>
  );
}
