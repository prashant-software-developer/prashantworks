import { Link } from "react-router-dom";
import { Blueprint, ChatArt, ReviewArt, StackArt, IllustratedSteps } from "../components/Art";
import { Closing, SectionHead } from "../components/Layout";
import { useTitle } from "../components/useTitle";
import { contact, offers, process } from "../data/site";

const ART = { review: ReviewArt, stack: StackArt, chat: ChatArt };
const pad2 = (n: number) => String(n).padStart(2, "0");

/* "Which one do I need?": one line per situation, pointing at an offer. */
const pick = [
  { when: "Your AI feature is live, but you are not sure it is right often enough", go: "audit" },
  { when: "You built an MVP with Lovable, Bolt, Cursor or no-code and real users are coming", go: "production" },
  { when: "Your SaaS product needs its first (or next) AI feature", go: "feature" },
  { when: "You only have an idea, or need design without code", go: "product" },
] as const;
const nameOf = (id: string) => offers.find((o) => o.id === id)?.name ?? "A free call";

export default function Services() {
  useTitle("Services and pricing", "Fixed-price AI reliability audits from $1,500, prototype-to-production builds and AI feature sprints by product engineer Prashant Kumar Singh. Start with a free teardown.");
  return (
    <>
      <section className="pb-16 pt-20 md:pb-24 md:pt-32">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-x-20">
          <div className="lg:col-span-8">
            <p className="eyebrow">Services and pricing</p>
            <h1 className="display mt-8">
              From prototype
              <br />
              <span>to <span className="text-primary">trusted.</span></span>
            </h1>
          </div>
          <div className="flex max-w-xl flex-col justify-end lg:col-span-4">
            <p className="text-body-lg text-muted-foreground lg:text-xl lg:leading-relaxed">Three fixed offers for founders and product teams building with AI. Scope and price agreed in writing, and a free teardown before you pay anything.</p>
          </div>
        </div>
      </section>

      {/* Which one do I need? */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <p className="eyebrow">Which one do I need?</p>
          <ul className="mt-8 border-t">
            {pick.map((p) => (
              <li key={p.go} className="border-b">
                <a href={p.go === "product" ? "/book?topic=product" : `#${p.go}`} className="group flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-10">
                  <span className="text-body-lg">{p.when}</span>
                  <span className="shrink-0 font-medium text-primary underline-offset-4 group-hover:underline">{p.go === "product" ? "Start with a free call" : nameOf(p.go)} &rarr;</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The three offers in detail */}
      <section className="pb-24 md:pb-32">
        <div className="wrap border-t">
          {offers.map((o, i) => {
            const Drawing = ART[o.art];
            return (
              <article key={o.id} id={o.id} className="grid scroll-mt-24 gap-10 border-b py-14 md:grid-cols-12 md:gap-x-10 md:py-20 lg:gap-x-20">
                <div className="md:col-span-5">
                  <Blueprint className="h-56 border px-6 md:h-64">
                    <Drawing className="h-full max-h-52 w-full max-w-[20rem]" />
                  </Blueprint>
                  <p className="mt-8">
                    <span className="text-5xl font-light tracking-tight">{o.price}</span>
                  </p>
                  <p className="mt-2 text-small text-muted-foreground">{o.unit}</p>
                  <Link to={`/book?topic=${o.id}`} className={`mt-8 ${"featured" in o && o.featured ? "btn-primary" : "btn-ghost"}`}>{o.cta}</Link>
                </div>
                <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                  <p className="eyebrow">{pad2(i + 1)} · {o.name}</p>
                  <h2 className="mt-5 text-3xl font-light tracking-tight md:text-4xl">{o.title}</h2>
                  <p className="mt-3 text-small text-muted-foreground">For {o.who.charAt(0).toLowerCase() + o.who.slice(1)}</p>
                  <p className="mt-6 max-w-xl text-muted-foreground lg:text-body-lg">{o.text}</p>
                  <p className="eyebrow mt-10">What you get</p>
                  <ul className="mt-5 space-y-4 border-t pt-6">
                    {o.items.map((t) => (
                      <li key={t} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-primary" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
          <div className="grid gap-6 py-12 text-muted-foreground md:grid-cols-2 md:gap-x-20">
            <p><span className="text-foreground">Starting from an idea?</span> A design sprint ($2,000, 5 days) gives you a clickable prototype and a scope any developer can quote from. An MVP sprint ($3,000, 3 weeks) designs, builds and deploys one flow. <Link to="/book?topic=product" className="text-foreground underline underline-offset-4 hover:text-primary">Book a call</Link>.</p>
            <p><span className="text-foreground">Ongoing help after launch?</span> Monthly support for fixes, features and AI tuning, agreed on a call. AI training programmes run through <a href={contact.fynolabs} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">FynoLabs</a>.</p>
          </div>
        </div>
      </section>

      <section className="section-y border-t">
        <div className="wrap">
          <SectionHead eyebrow="How we work" heading={<>Free first, <span className="text-primary">fixed after</span></>} />
          <div className="mt-20 md:mt-28">
            <IllustratedSteps steps={process} />
          </div>
        </div>
      </section>

      <Closing heading={<>Send me your prototype.<br /><span className="text-primary">I&rsquo;ll tell you what will break.</span></>} body="Book 30 minutes or email a link. You get a one-page teardown either way, free." topic="production" />
    </>
  );
}
