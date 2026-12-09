import { Link } from "react-router-dom";
import type { Project } from "../data/cases/types";
import { CoverArt } from "./CaseArt";
import { images } from "../data/images";
import { Shot } from "./Shot";

export const kindLabel = (p: Project) => p.typeLabel ?? (p.kind === "inhouse" ? `In-house · ${p.title}` : p.kind === "own" ? "Own product" : p.kind === "concept" ? "Design concepts" : "Freelance project");

/** Covers close to the 4:3 frame fill it; other real screens sit framed on the grey panel. Only projects without a screen get the illustration. */
const fitsFrame = (id: string) => {
  const m = images[id];
  return !!m && Math.abs(m.w / m.h / (4 / 3) - 1) <= 0.05;
};

/** image: show this screenshot framed instead of the cover (used where cards must match). */
export function ProjectCard({ p, image }: { p: Project; image?: string }) {
  return (
    <Link to={`/work/${p.slug}`} className="group flex h-full flex-col">
      {image ? <Shot id={image} framed alt={`${p.title}: ${p.short}`} sizes="(min-width: 768px) 45vw, 90vw" /> : p.cover ? <Shot id={p.cover} framed={!fitsFrame(p.cover)} alt={`${p.title}: ${p.short}`} sizes="(min-width: 768px) 45vw, 90vw" /> : <CoverArt icon={p.icon} slug={p.slug} />}
      <div className="mt-5 flex flex-1 items-start justify-between gap-8 border-b pb-6 md:mt-8 md:pb-8">
        <div>
          <p className="eyebrow text-[0.6875rem] md:text-eyebrow">{kindLabel(p)} · {p.category}</p>
          <h3 className="mt-2 text-base md:mt-4 md:text-title">{p.title}</h3>
          <p className="mt-1 text-small text-muted-foreground md:mt-2 md:text-body-lg">{p.short}</p>
        </div>
      </div>
    </Link>
  );
}

