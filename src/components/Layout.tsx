import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { trackEvent } from "../analytics";
import { contact } from "../data/site";

const nav = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/ai-training", label: "AI Training" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
];

/** One label everywhere for the main action; the small print under it says free, 30 minutes. */
export const BOOK_LABEL = "Book a free call";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** The one action this site is built for. */
export function BookButton({ topic, label = BOOK_LABEL, className = "" }: { topic?: string; label?: string; className?: string }) {
  return (
    <Link to={topic ? `/book?topic=${topic}` : "/book"} onClick={() => trackEvent("book_click", { topic: topic ?? "general", from: typeof location !== "undefined" ? location.pathname : "" })} className={`btn-primary ${className}`}>
      {label}
    </Link>
  );
}

/** Small print under a booking button: removes the reasons not to click. */
export const Reassure = ({ className = "" }: { className?: string }) => (
  <p className={`text-small text-muted-foreground ${className}`}>Free · 30 minutes · No commitment</p>
);

/** The site mark: a square (structure) with its shipped corner in blue. Same language as the drawings. */
export const Mark = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
    <rect x="0.75" y="0.75" width="22.5" height="22.5" className="stroke-foreground" strokeWidth="1.5" />
    <path d="M10 23.25A13.25 13.25 0 0 1 23.25 10V23.25Z" className="fill-primary" />
  </svg>
);

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b bg-background ${scrolled || open ? "border-border" : "border-transparent"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-3 md:h-20 md:gap-6">
        {/* Phones: the name stays on one line; the mark steps aside under 400 px to make room for the button */}
        <Link to="/" className="flex min-h-11 items-center gap-3 whitespace-nowrap text-[0.9375rem] font-medium tracking-tight sm:text-body" aria-label="Prashant Kumar Singh, home">
          <Mark className="h-6 w-6 max-[399px]:hidden" />
          Prashant Kumar Singh
        </Link>
        <div className="hidden items-center gap-8 lg:flex xl:gap-10">
          <nav className="flex items-center gap-7 xl:gap-10" aria-label="Main">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => `text-eyebrow uppercase transition-colors hover:text-foreground ${isActive ? "text-foreground" : "text-muted-foreground"}`}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/book" onClick={() => trackEvent("book_click", { topic: "general", from: "header" })} className="btn-primary min-h-10 px-5">{BOOK_LABEL}</Link>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          {/* Shorter on phones so the name, the button and the menu fit at 320 px */}
          <Link to="/book" onClick={() => trackEvent("book_click", { topic: "general", from: "header" })} className="btn-primary min-h-10 whitespace-nowrap px-3 text-xs max-[359px]:hidden">Book a call</Link>
          <button
            className="-mr-2 flex h-11 w-11 items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap border-t pb-8 pt-2 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="row-link group">
              {n.label}
            </Link>
          ))}
          <BookButton className="mt-8 w-full" />
          <Reassure className="mt-3 text-center" />
        </nav>
      )}
    </header>
  );
}

/**
 * Closing band at the end of every page: one clear next step.
 * By default the step is a free call. When the heading promises something written (a teardown, a task review),
 * pass `send` so the main button opens an email instead, and the call becomes the second option.
 */
export function Closing({ eyebrow = "Next step", heading, body, topic, label, note, send }: { eyebrow?: string; heading?: ReactNode; body?: string; topic?: string; label?: string; note?: string; send?: { label: string; subject: string } }) {
  const linkCls = "text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground";
  const whatsapp = (
    <a href={`https://wa.me/${contact.phoneHref.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hi Prashant, I'd like a free teardown of my product: ")}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("whatsapp_click", { from: "closing" })} className={linkCls}>message on WhatsApp</a>
  );
  return (
    <section className="py-20 md:py-28">
      <div className="wrap">
        <div className="relative overflow-hidden border bg-[hsl(225_20%_98%)] px-6 py-16 text-center md:px-16 md:py-24">
          <div aria-hidden="true" className="blueprint-grid opacity-70" />
          <div className="relative mx-auto max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="h-section mt-6">
              {heading ?? (
                <>
                  Tell me what you're building.
                  <br />
                  <span className="text-primary">I'll tell you how I'd ship it.</span>
                </>
              )}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-body-lg text-muted-foreground">
              {body ?? "Pick a time that suits you. You'll leave the call with a clear next step, whether we work together or not."}
            </p>
            <div className="mt-10 flex flex-col items-center">
              {send ? (
                <a href={`mailto:${contact.email}?subject=${encodeURIComponent(send.subject)}`} onClick={() => trackEvent("email_click", { from: "closing", topic: topic ?? "general" })} className="btn-primary">
                  {send.label}
                </a>
              ) : (
                <BookButton topic={topic} label={label} />
              )}
              {note ? <p className="mt-5 text-small text-muted-foreground">{note}</p> : <Reassure className="mt-5" />}
              {send ? (
                <p className="mt-8 text-small text-muted-foreground">
                  Or write to <a href={`mailto:${contact.email}`} className={linkCls}>{contact.email}</a>. Prefer to talk? <Link to={topic ? `/book?topic=${topic}` : "/book"} onClick={() => trackEvent("book_click", { topic: topic ?? "general", from: "closing" })} className={linkCls}>Book a free call</Link> or {whatsapp}.
                </p>
              ) : (
                <p className="mt-8 text-small text-muted-foreground">
                  Prefer to write? <a href={`mailto:${contact.email}?subject=Free%20teardown`} onClick={() => trackEvent("email_click", { from: "closing" })} className={linkCls}>Email a link</a> or {whatsapp}.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  // Phones: each link is a 44px row; from lg up the column goes back to its tight rhythm.
  const col = "text-small lg:space-y-3";
  const a = "flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground lg:block lg:min-h-0";
  return (
    <footer>
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-12 pb-16 pt-8 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-20 lg:pb-20 lg:pt-10">
        <div className="col-span-2 sm:col-span-3 lg:col-span-6">
          <p className="text-2xl font-light tracking-tight">Prashant Kumar Singh</p>
          <p className="mt-3 text-small text-muted-foreground">Product engineer & founder of FynoLabs · {contact.location}</p>
          <Link to="/book" className="text-link mt-8 text-primary">Book a free call</Link>
        </div>
        <div className={`${col} lg:col-span-2`}>
          <p className="eyebrow mb-3 lg:mb-5">Pages</p>
          <Link to="/work" className={a}>Work</Link>
          <Link to="/services" className={a}>Services</Link>
          <Link to="/ai-training" className={a}>AI Training</Link>
          <Link to="/blog" className={a}>Blog</Link>
          <Link to="/about" className={a}>About</Link>
          <Link to="/gallery" className={a}>Gallery</Link>
        </div>
        <div className={`${col} lg:col-span-2`}>
          <p className="eyebrow mb-3 lg:mb-5">Elsewhere</p>
          <a href={contact.linkedin} {...ext} className={a}>LinkedIn</a>
          <a href={contact.x} {...ext} className={a}>X</a>
          <a href={contact.github} {...ext} className={a}>GitHub</a>
          <a href={contact.fynolabs} {...ext} className={a}>FynoLabs</a>
        </div>
        <div className={`${col} lg:col-span-2`}>
          <p className="eyebrow mb-3 lg:mb-5">Contact</p>
          <a href={`mailto:${contact.email}`} className={a}>Email</a>
          <a href={contact.phoneHref} className={a}>{contact.phone}</a>
          <a href={contact.cv} {...ext} className={a}>CV</a>
        </div>
      </div>
      <div className="wrap pb-24 lg:pb-8">
        <div className="flex flex-col justify-between gap-2 border-t pt-6 text-eyebrow uppercase text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} Prashant Kumar Singh</span>
        <span>Designed and built by me</span>
        </div>
      </div>
    </footer>
  );
}

/** Phones: a booking bar that appears once the hero is out of view. */
function MobileBookBar() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (pathname.startsWith("/book")) return null;
  // AI labs reading the AI Training page get their own first step.
  const data = pathname.startsWith("/ai-training");
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 py-3 backdrop-blur transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <BookButton topic={data ? "data" : undefined} label={data ? "Get a free task review" : BOOK_LABEL} className="w-full" />
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:p-2">
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname} className="flex-1 motion-safe:animate-page-in">
        <Outlet />
      </main>
      <Footer />
      <MobileBookBar />
    </div>
  );
}

/**
 * Filters: plain words in a row, the chosen one in ink with a line under it. One look on every page (Work, archive, blog).
 * No boxes and no counts beside the names, so a row reads the same with four choices or ten. Each word is a 44px tap target.
 */
export function Filters<T extends string>({ items, value, onChange, label }: { items: { key: T; label: string }[]; value: T; onChange: (k: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="-mx-1.5 flex flex-wrap gap-x-4 md:gap-x-6">
      {items.map((it) => {
        const on = it.key === value;
        return (
          <button
            key={it.key}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(it.key)}
            className={`relative inline-flex min-h-11 items-center px-1.5 text-body transition-colors after:absolute after:inset-x-1.5 after:bottom-1.5 after:h-px after:origin-left after:bg-foreground after:transition-transform after:duration-300 motion-reduce:after:transition-none ${on ? "text-foreground after:scale-x-100" : "text-muted-foreground after:scale-x-0 hover:text-foreground"}`}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

/** Shared section head: eyebrow + heading on the left, a short aside on the right. */
export function SectionHead({ eyebrow, heading, aside }: { eyebrow: string; heading: ReactNode; aside?: ReactNode }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-20">
      <div className="lg:col-span-7">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h-section mt-8">{heading}</h2>
      </div>
      {aside && <div className="max-w-md text-body-lg text-muted-foreground lg:col-span-5 lg:self-end">{aside}</div>}
    </div>
  );
}
