import { useState } from "react";
import { Arrow } from "./Arrow";
import { Shot } from "./Shot";
import { trackEvent } from "../analytics";
import { CONCEPTS_FIRST, conceptImage, concepts, conceptsHub, conceptUrl, type Concept } from "../data/concepts";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** The six shown before "Show all": one from each of six industries, light and dark in turn. The rest follow in industry order. */
const FIRST = ["nadi", "dhyana", "kavacha", "surya", "prithvi", "nyaya"];
const ordered: Concept[] = [...FIRST.map((s) => concepts.find((c) => c.slug === s)!), ...concepts.filter((c) => !FIRST.includes(c.slug))];

/** Same shape as a project card, but it opens the live site, so it carries the outward arrow. */
export function ConceptCard({ c }: { c: Concept }) {
  return (
    <a href={conceptUrl(c)} {...ext} onClick={() => trackEvent("concept_click", { concept: c.slug })} className="group flex h-full flex-col">
      <Shot id={conceptImage(c)} framed alt={`${c.name}, a concept site for ${c.kind.toLowerCase()}. ${c.moment}`} sizes="(min-width: 768px) 45vw, 90vw" />
      <div className="mt-5 flex flex-1 items-start justify-between gap-4 border-b pb-6 md:mt-8 md:gap-8 md:pb-8">
        <div>
          <p className="eyebrow text-[0.6875rem] md:text-eyebrow"><span className="hidden md:inline">Concept · </span>{c.industry}</p>
          <h3 className="mt-2 text-base md:mt-4 md:text-title">{c.name}</h3>
          <p className="mt-1 text-small text-muted-foreground md:mt-2 md:text-body-lg">{c.kind}</p>
        </div>
        <Arrow diagonal className="mt-0.5 text-muted-foreground transition-colors group-hover:text-primary md:mt-1" />
        <span className="sr-only">Opens the live site in a new tab</span>
      </div>
    </a>
  );
}

/** The hub that lists all twenty. It fills the last row of three on wide screens; on two columns the twenty already end on a full row. */
function HubCard() {
  return (
    <a href={conceptsHub} {...ext} onClick={() => trackEvent("concept_click", { concept: "hub" })} className="group flex h-full flex-col">
      <Shot id="concepts/hub" framed alt="FynoLabs Concepts: the page that lists all twenty concept sites by industry" sizes="(min-width: 768px) 45vw, 90vw" />
      <div className="mt-8 flex flex-1 items-start justify-between gap-8 border-b pb-8">
        <div>
          <p className="eyebrow">Concept sites · All twenty</p>
          <h3 className="mt-4 text-title">FynoLabs Concepts</h3>
          <p className="mt-2 text-body-lg text-muted-foreground">The whole set on one page</p>
        </div>
        <Arrow diagonal className="mt-1 text-muted-foreground transition-colors group-hover:text-primary" />
        <span className="sr-only">Opens the live site in a new tab</span>
      </div>
    </a>
  );
}

/** All twenty, in the grid every other set of cards on the site uses. `first` shows that many until the visitor asks for the rest. */
export function ConceptGrid({ first = CONCEPTS_FIRST }: { first?: number }) {
  const [open, setOpen] = useState(false);
  const all = first >= ordered.length;
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-10 md:gap-y-20 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24">
        {ordered.map((c, i) => (
          <li key={c.slug} className={!all && !open && i >= first ? "hidden" : ""}>
            <ConceptCard c={c} />
          </li>
        ))}
        <li className={`hidden ${all || open ? "lg:block" : ""}`}>
          <HubCard />
        </li>
      </ul>
      {!all && (
        <div className="mt-14 flex justify-center">
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="btn-ghost">
            {open ? "Show fewer" : `Show all ${ordered.length} concept sites`}
          </button>
        </div>
      )}
    </>
  );
}
