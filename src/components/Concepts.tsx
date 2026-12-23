import { useState } from "react";
import { Arrow } from "./Arrow";
import { Filters } from "./Layout";
import { Shot } from "./Shot";
import { trackEvent } from "../analytics";
import { CONCEPTS_FIRST, conceptAlt, conceptImage, concepts, conceptSet, conceptSets, conceptsHub, conceptUrl, type Concept, type ConceptSetId } from "../data/concepts";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * The six shown before "Show all": every set is there, light and dark in turn.
 * After them the sets take turns, one page each, so any stretch of the mixed grid shows more than one look.
 */
const FIRST = ["nadi", "paka", "tara", "ganita", "ambara", "dhyana"];
const rest = conceptSets.map((s) => concepts.filter((c) => c.set === s.id && !FIRST.includes(c.slug)));
const turns: Concept[] = [];
for (let i = 0; rest.some((r) => i < r.length); i++) for (const r of rest) if (i < r.length) turns.push(r[i]);
const ordered: Concept[] = [...FIRST.map((s) => concepts.find((c) => c.slug === s)!), ...turns];

type SetKey = "all" | ConceptSetId;
const setItems: { key: SetKey; label: string; count: number }[] = [
  { key: "all", label: "All", count: concepts.length },
  ...conceptSets.map((s) => ({ key: s.id as SetKey, label: s.chip, count: concepts.filter((c) => c.set === s.id).length })),
];

/**
 * Same shape as a project card, but it opens the live site, so it carries the outward arrow.
 * The label names the set while the grid mixes sets; inside one set it names the industry alone.
 */
export function ConceptCard({ c, showSet = true }: { c: Concept; showSet?: boolean }) {
  return (
    <a href={conceptUrl(c)} {...ext} onClick={() => trackEvent("concept_click", { concept: c.slug, set: c.set })} className="group flex h-full flex-col">
      {/* A card's picture is at most 23% of a wide window and 37% of a narrow one, so the 800 px file is enough on nearly every screen. */}
      <Shot id={conceptImage(c)} framed alt={conceptAlt(c)} sizes="(min-width: 1024px) 23vw, 37vw" />
      <div className="mt-5 flex flex-1 items-start justify-between gap-4 border-b pb-6 md:mt-8 md:gap-8 md:pb-8">
        <div>
          <p className="eyebrow text-[0.6875rem] md:text-eyebrow">
            {showSet ? <>{conceptSet(c).chip}<span className="hidden md:inline"> · {c.industry}</span></> : c.industry}
          </p>
          <h3 className="mt-2 text-base md:mt-4 md:text-title">{c.name}</h3>
          <p className="mt-1 text-small text-muted-foreground md:mt-2 md:text-body-lg">{c.kind}</p>
        </div>
        <Arrow diagonal className="mt-0.5 text-muted-foreground transition-colors group-hover:text-primary md:mt-1" />
        <span className="sr-only">Opens the live site in a new tab</span>
      </div>
    </a>
  );
}

/** The hub that lists every page by set and by industry. It only appears where it completes the last row. */
function HubCard() {
  return (
    <a href={conceptsHub} {...ext} onClick={() => trackEvent("concept_click", { concept: "hub", set: "hub" })} className="group flex h-full flex-col">
      <Shot id="concepts/hub" framed alt={`FynoLabs Concepts: the page that lists all ${concepts.length} concept sites by set and by industry`} sizes="(min-width: 1024px) 23vw, 37vw" />
      <div className="mt-5 flex flex-1 items-start justify-between gap-4 border-b pb-6 md:mt-8 md:gap-8 md:pb-8">
        <div>
          <p className="eyebrow text-[0.6875rem] md:text-eyebrow">All {concepts.length}<span className="hidden md:inline"> · {conceptSets.length} sets</span></p>
          <h3 className="mt-2 text-base md:mt-4 md:text-title">FynoLabs Concepts</h3>
          <p className="mt-1 text-small text-muted-foreground md:mt-2 md:text-body-lg">Every set on one page</p>
        </div>
        <Arrow diagonal className="mt-0.5 text-muted-foreground transition-colors group-hover:text-primary md:mt-1" />
        <span className="sr-only">Opens the live site in a new tab</span>
      </div>
    </a>
  );
}

/**
 * Every concept site, in the grid every other set of cards on the site uses, with one button for each set.
 * `first` shows that many until the visitor asks for the rest. Every card is in the page from the start, so the links work without scripts.
 */
export function ConceptGrid({ first = CONCEPTS_FIRST }: { first?: number }) {
  const [set, setSet] = useState<SetKey>("all");
  const [open, setOpen] = useState(false);
  const list = set === "all" ? ordered : concepts.filter((c) => c.set === set);
  const all = first >= list.length;
  const shown = all || open ? list.length : first;
  const info = conceptSets.find((s) => s.id === set);
  // The hub card fills a last row that would otherwise end one short: on three columns, on two, on both or on neither.
  const three = shown % 3 === 2;
  const two = shown % 2 === 1;
  const hub = three && two ? "" : three ? "hidden lg:block" : two ? "lg:hidden" : "hidden";
  return (
    <>
      <Filters label="Show one set of concept sites" value={set} onChange={(k) => { setSet(k); setOpen(false); }} items={setItems} />
      <p className="mt-6 max-w-2xl text-muted-foreground" aria-live="polite">
        {info ? <><span className="text-foreground">{info.no} · {info.name}.</span> {info.line}</> : <>Five sets, each made a different way. Pick one to see only its pages.</>}
      </p>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-10 md:gap-y-20 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24">
        {list.map((c, i) => (
          <li key={c.slug} className={i >= shown ? "hidden" : ""}>
            <ConceptCard c={c} showSet={set === "all"} />
          </li>
        ))}
        <li className={hub}>
          <HubCard />
        </li>
      </ul>
      {!all && (
        <div className="mt-14 flex justify-center">
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="btn-ghost">
            {open ? "Show fewer" : set === "all" ? `Show all ${list.length} concept sites` : `Show all ${list.length} in this set`}
          </button>
        </div>
      )}
    </>
  );
}
