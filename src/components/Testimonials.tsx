import { Link } from "react-router-dom";
import { SectionHead } from "./Layout";
import { approvedTestimonials } from "../data/testimonials";

/** Client quotes. Renders nothing until at least one client has approved their quote. */
export function Testimonials() {
  const list = approvedTestimonials;
  if (list.length === 0) return null;
  return (
    <section className="section-y border-t">
      <div className="wrap">
        <SectionHead eyebrow="Clients" heading={<>What clients <span className="text-primary">say</span></>} />
        <div className={`mt-16 grid gap-6 ${list.length > 1 ? "md:grid-cols-2" : ""} ${list.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {list.map((t) => (
            <figure key={t.company} className="flex flex-col border bg-background p-8 md:p-10">
              <span aria-hidden="true" className="text-5xl font-light leading-none text-primary">&ldquo;</span>
              <blockquote className="mt-4 flex-1 text-body-lg leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-8 border-t pt-5 text-small">
                <span className="block text-foreground">{t.name}</span>
                <span className="text-muted-foreground">
                  {t.role}, {t.company}
                  {t.caseSlug && (
                    <>
                      {" · "}
                      <Link to={`/work/${t.caseSlug}`} className="text-primary underline-offset-4 hover:underline">Case study</Link>
                    </>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
