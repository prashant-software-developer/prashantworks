import type { CaseContent } from "./types";

/**
 * FynoLabs Concepts (Dec 2026): twenty product sites for made-up companies, live at concepts.fynolabs.si.
 * Facts come from the repository's own design notes (DESIGN.md) and its audit reports. No client work is shown,
 * and nothing here says more than the pages do: every one of them states that it is a design concept.
 */
export const content: Record<string, CaseContent> = {
  "concept-sites": {
    tagline: "Twenty product sites for companies that do not exist, two for each of ten industries",
    summary:
      "FynoLabs Concepts is a set of twenty live product sites, each for a made-up company in a different line of work: a developer platform, a heart-monitoring ring, a law firm with a price list, a home solar installer. Every page is designed, written and built from nothing, every picture is modelled and rendered for it, and each has one moment of its own that a visitor can drag, press or watch. They show what a product site from my studio looks like before you have one.",
    seo: {
      title: "FynoLabs Concepts: twenty product sites",
      description:
        "Twenty live concept product sites across ten industries, with 3D imagery and working demos. Designed and built at FynoLabs by Prashant Kumar Singh.",
      keywords: [
        "product website design",
        "landing page design concepts",
        "3D product website design",
        "interactive product page",
        "scroll animation website design",
        "website designer and developer for startups",
      ],
    },
    context: {
      problem:
        "A studio's best client work usually sits behind an NDA, and one or two public sites cannot show range. A founder choosing who should build their product site wants to see something close to their own business: their industry, their kind of product, their tone. This needed a body of work wide enough that most visitors find a page near their own, and honest enough that nobody mistakes it for client work.",
      audience: [
        { who: "Founders", need: "See what a product site for a company like theirs could look like, live, before a first call." },
        { who: "Product and marketing teams", need: "Judge the craft that matters to them: type, motion, 3D imagery and how a page behaves on a phone." },
        { who: "Agencies", need: "Check that one system holds across twenty brands before bringing the studio into a build." },
      ],
      goals: [
        "Two concepts for each of ten industries, each with its own product and tone",
        "One shared system, so twenty sites read as one studio's work",
        "No stock imagery: every picture modelled for its page",
        "Every page says plainly that it is a concept",
      ],
    },
    approach: [
      { title: "Measure before drawing", text: "Type sizes, spacing and corner radii were measured on the best product pages on the web and written down as one scale, so nothing on a page is a guess." },
      { title: "One system, twenty brands", text: "A shared set of tokens, tiles and sections. Each concept adds its own accent, product, pictures and one moment of its own." },
      { title: "Model every picture", text: "Each laptop, phone and object is built and lit in Blender from a script, then rendered for the tile it sits in." },
      { title: "Audit like a product", text: "Every page is scrolled by a script at nineteen screen sizes, and none goes live until the report is clean." },
    ],
    journey: {
      title: "From an industry to a live page",
      steps: ["Pick the industry", "Invent the product", "Name it", "Model the pictures", "Build the page", "Audit and ship"],
      key: 3,
    },
    structure: {
      root: "each page",
      groups: [
        { name: "Hero", items: ["One headline", "The product, rendered", "One action"] },
        { name: "Highlights", items: ["Three or four tiles", "Words top left", "Picture clear of them"] },
        { name: "Chapters", items: ["One live moment", "Two-tone copy", "Ruled figures"] },
        { name: "Close", items: ["Plans or steps", "One call to action", "The concept note"] },
      ],
    },
    chapters: [
      {
        title: "One system, twenty voices",
        kicker: "The shared design system",
        icon: "layout",
        problem: "Twenty sites made one at a time drift apart: a different type scale here, a different corner there. Twenty made from one template all look the same.",
        thinking: [
          "Everything shared lives in one stylesheet: a type scale of thirteen sizes, three corner radii, one section rhythm, one tile and one set of buttons. A page cannot invent a size.",
          "Each concept then gets what makes a brand: an accent colour, a product, its own pictures and its own way of talking. A law firm leads with its price list; a carbon-removal company leads with a rock.",
          "Each name is a Sanskrit word for what the product does: Sutra, a thread, for a build pipeline; Nadi, a pulse, for a heart ring. The word and its meaning sit in every footer.",
          "After the twentieth page, a census of every type size, gap and radius on all of them brought the outliers back to the system.",
        ],
        images: ["concepts/hub", "concepts/sutra", "concepts/akasha", "concepts/prana", "concepts/nyaya", "concepts/kriya", "concepts/vidya", "concepts/medha"],
      },
      {
        title: "Pictures made for the page",
        kicker: "3D, modelled and rendered",
        icon: "box",
        problem: "Stock photos and downloaded device mock-ups make every product site look like the last one, and they never quite fit the page they are dropped into.",
        thinking: [
          "Every laptop, phone, ring, key and house is modelled and lit in Blender from a script, so a picture can be reframed or relit for the tile it sits in.",
          "Most objects are rendered as cut-outs with their own soft shadow, so they sit on the page's own colour and there is no edge to line up.",
          "On the hero devices the screen is not a picture: the app is real HTML, mapped onto the rendered laptop or phone, so it moves and stays sharp.",
          "Where a picture carries words, its subject is kept out of the top left of the tile. A script checks every such tile at fourteen screen sizes and reports any caption that touches the subject.",
        ],
        images: ["concepts/nadi", "concepts/kavacha", "concepts/dhyana", "concepts/prithvi", "concepts/raksha", "concepts/vastu", "concepts/surya", "concepts/artha"],
      },
      {
        title: "One moment on every page",
        kicker: "Live demos, not screenshots",
        icon: "spark",
        problem: "A product page that only describes the product asks for trust. A page that lets you try one small part of it earns some.",
        thinking: [
          "Each concept has one moment that belongs to it alone, and on nearly every page it is something to use. On Akasha you drag the traffic and machines drop onto a stack while the hourly cost follows. On Nyaya you add work to a list and see the total and the date.",
          "The demos are small programs with real rules: a salary is split into four pots, a home's whole bill is worked out from its price and deposit, a bedtime story swaps its words for Spanish a few each night.",
          "Scroll does the rest: a ring turns, a sun crosses a model house, a card model of a courtyard house builds itself. With reduced motion switched on, each one shows its finished state instead.",
        ],
        images: ["concepts/bodhi", "concepts/alaya", "concepts/nidhi", "concepts/vidhi", "concepts/chitta"],
      },
      {
        title: "Checked like a product",
        kicker: "Audits on every page",
        icon: "shield",
        problem: "Concept work is usually judged on one desktop screenshot. Real visitors arrive on a small phone, a short laptop or a tablet held sideways.",
        thinking: [
          "An audit script scrolls every page at nineteen real screen sizes, from a 320-pixel phone to a wide monitor, and reports text that is clipped, covered or off the screen, and any sideways scroll.",
          "A second pass presses every button and drags every slider to both ends before checking again.",
          "A third check looks at what is painted behind every line of text and reports words that sit on a picture, or on a ground too close to their own colour.",
          "A page is released only when its reports are clean, and the same audits then run against the live sites.",
        ],
        images: ["concept-phones"],
      },
    ],
    decisions: [
      {
        title: "A system first, then twenty brands",
        problem: "Twenty one-off designs would take months and would not look like one studio's work.",
        alt: "Design each site from a blank page.",
        choice: "One shared stylesheet for type, spacing, corners and sections, with each concept adding only its accent, product, pictures and signature moment.",
        why: "The system makes the twentieth page as careful as the first, and leaves the time for what makes each brand its own.",
      },
      {
        title: "Model the pictures instead of buying them",
        problem: "Stock imagery is fast, but it makes a page look like every other page and cannot be changed to fit.",
        alt: "Licensed photos and downloaded device mock-ups.",
        choice: "Every object is modelled and rendered for its page, with the live interface mapped onto the device.",
        why: "A picture can be reframed when a caption needs the space, and nothing on a page is borrowed.",
      },
      {
        title: "Say it is a concept, on every page",
        problem: "A convincing page for a made-up bank or clinic could mislead someone who lands on it from a search.",
        alt: "Leave the pages unlabelled so they look like live businesses.",
        choice: "Each page says in its footer and its first footnote that it is a design concept, with no real client logos and no invented testimonials.",
        why: "The work is meant to show craft, and it only does that if nobody has to wonder whether it is real.",
      },
    ],
    features: [
      { icon: "layout", title: "Twenty sites, ten industries", text: "Software, medical, cybersecurity, legal, productivity, finance, real estate, education, climate and AI." },
      { icon: "box", title: "3D made for each page", text: "Laptops, phones, rings, keys and houses, modelled and rendered in Blender." },
      { icon: "spark", title: "A signature moment on every page", text: "One thing a visitor can drag, press or watch, built with real rules." },
      { icon: "shield", title: "Audited at nineteen sizes", text: "Clipped text, covered text and sideways scroll are caught by a script." },
      { icon: "link", title: "One hub", text: "concepts.fynolabs.si lists all twenty by industry." },
    ],
    system: [
      { name: "Pages", items: ["Vite, one build for 21 pages", "HTML and CSS", "One shared stylesheet"] },
      { name: "Motion", items: ["GSAP and ScrollTrigger", "Lenis", "Reduced-motion states"] },
      { name: "3D", items: ["Blender, scripted in Python", "Cycles renders", "WebP cut-outs"] },
      { name: "Checks", items: ["Playwright audits", "19 screen sizes", "Legibility check"] },
      { name: "Hosting", items: ["Vercel", "21 subdomains"] },
    ],
    outcome: [
      "Twenty concept sites and a hub, live at concepts.fynolabs.si, each on its own subdomain.",
      "Two concepts for each of ten industries, each with its own product, accent, pictures and signature moment.",
      "Every picture modelled and rendered for its page, with no stock imagery and no borrowed device mock-ups.",
      "All twenty-one pages clean in the overflow audit at nineteen screen sizes, with motion on and after every control has been used.",
      "Every page labelled as a design concept, with no real client names and no invented testimonials.",
    ],
    learned: [
      "A written system is what lets the twentieth page be as careful as the first.",
      "One caption sitting over a picture was caught by eye. A script written that day found the others, at screen sizes nobody tries by hand.",
      "One thing a visitor can do is worth more than three more sections of description.",
    ],
  },
};
