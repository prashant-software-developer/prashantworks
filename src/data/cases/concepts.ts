import type { CaseContent } from "./types";

/**
 * FynoLabs Concepts (Dec 2026): 154 product pages for made-up companies in eight sets, live at concepts.fynolabs.si.
 * Facts come from the repository's own notes (DESIGN.md, docs/, and the README of each set under scripts/) and its
 * audit reports. No client work is shown, and nothing here says more than the pages do: every one of them states
 * that it is a design concept.
 */
export const content: Record<string, CaseContent> = {
  "concept-sites": {
    tagline: "154 product pages for companies that do not exist, in eight sets, each made a different way",
    summary:
      "FynoLabs Concepts is a collection of 154 live product pages, each for a made-up company: a heart-monitoring ring, a law firm with a price list, a fleet router, a tank planner for craft breweries. They come in eight sets, and each set has its own way of making a page: modelled in 3D, lit like film, painted like marble, drawn in halftone, printed in two inks, drawn in code, painted in pixels and animated in code. Every page is designed, written and built from nothing, and every picture is made for it. They show what a product site from my studio looks like before you have one.",
    seo: {
      title: "FynoLabs Concepts: 154 concept product sites",
      description:
        "154 live concept product pages in eight sets: 3D renders, film-lit scenes, painted scenes, halftone drawings, two-ink print, drawings made in code, pixel-art games and drawings that move. Designed and built at FynoLabs by Prashant Kumar Singh.",
      keywords: [
        "product website design",
        "landing page design concepts",
        "SaaS landing page design",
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
        { who: "Product and marketing teams", need: "Judge the craft that matters to them: type, motion, pictures and how a page behaves on a phone." },
        { who: "Agencies", need: "Check that one system holds across a whole set of brands before bringing the studio into a build." },
      ],
      goals: [
        "A page near most visitors' own business: 154 pages across twelve industries",
        "Eight sets, so the work shows range of taste as well as range of industry",
        "No stock imagery and no image generator: every picture made for its page",
        "Every page says plainly that it is a concept",
      ],
    },
    approach: [
      { title: "Measure before drawing", text: "Type sizes, spacing and corner radii were measured on the best product pages on the web and written down as one scale, so nothing on a page is a guess." },
      { title: "One system for each set", text: "A shared stylesheet or a generator for each set. A page adds only its product, words, colours and pictures." },
      { title: "Make every picture", text: "Rendered in Blender, drawn and dithered in code, or set in type and two inks. Nothing is bought, and nothing comes from an image generator." },
      { title: "Audit like a product", text: "Every page is opened by a script on a desktop and on a phone, and none goes live until the report is clean." },
    ],
    journey: {
      title: "From an industry to a live page",
      steps: ["Pick the industry", "Invent the product", "Name it", "Make the pictures", "Build the page", "Audit and ship"],
      key: 3,
    },
    structure: {
      root: "the collection",
      groups: [
        { name: "01 In three dimensions", items: ["20 pages", "Modelled in 3D", "Own subdomains"] },
        { name: "02 On film", items: ["20 pages", "One rendered scene each", "20 hero layouts"] },
        { name: "03 In marble", items: ["4 pages", "Painted scenes", "Dashboard in the hero"] },
        { name: "04 In halftone", items: ["40 pages", "Drawings dithered in code", "A live chart or demo"] },
        { name: "05 In print", items: ["20 pages", "Two spot inks", "A working figure"] },
        { name: "06 On watch", items: ["20 pages", "Drawings that run in code", "A demo to work"] },
        { name: "07 Press start", items: ["20 pages", "Pixel art painted in code", "A game to play"] },
        { name: "08 Made to move", items: ["10 pages", "Drawings that move", "Something to try"] },
      ],
    },
    chapters: [
      {
        title: "In three dimensions",
        kicker: "Set 01 · 20 pages, modelled in 3D",
        icon: "box",
        problem: "Stock photos and downloaded device mock-ups make every product site look like the last one, and a page that only describes a product asks for trust instead of earning it.",
        thinking: [
          "Two concepts for each of ten industries, from a developer platform to a home solar installer. Everything shared lives in one stylesheet: a type scale of thirteen sizes, three corner radii, one section rhythm, one tile and one set of buttons. A page cannot invent a size.",
          "Every laptop, phone, ring, key and house is modelled and lit in Blender from a script, so a picture can be reframed or relit for the tile it sits in. Most are rendered as cut-outs with their own soft shadow, so they sit on the page's own colour.",
          "On the hero devices the screen is not a picture: the app is real HTML, mapped onto the rendered laptop or phone, so it moves and stays sharp.",
          "Each page has one moment that belongs to it alone, and on nearly every page it is something to use. On Akasha you drag the traffic and machines drop onto a stack while the hourly cost follows. On Nyaya you add work to a list and see the total and the date.",
          "Each name is a Sanskrit word for what the product does: Sutra, a thread, for a build pipeline; Nadi, a pulse, for a heart ring. The word and its meaning sit in every footer.",
        ],
        images: ["concepts/nadi", "concepts/sutra", "concepts/akasha", "concepts/kavacha", "concepts/dhyana", "concepts/prithvi", "concepts/nyaya", "concepts/vastu", "concepts/surya", "concepts/bodhi", "concepts/medha", "concepts/artha"],
      },
      {
        title: "On film",
        kicker: "Set 02 · 20 pages, lit like film",
        icon: "video",
        problem: "A landing page can open like a film still: one picture, one sentence, one action. The hard part is the rest of the page, which usually falls back to a template the moment the picture ends.",
        thinking: [
          "Each page is built on one picture: a small 3D scene, a lit tent in a meadow, a lighthouse, a door standing open in a field. It is rendered in Blender and finished in code like film: a glow around the lights, a graded curve, grain, and a sky darkened until the headline over it measures as readable.",
          "No two openings are composed the same way. Twenty pages have twenty hero layouts, from a headline over the whole picture to an arch window, a ticket card and one big number.",
          "Every scene is rendered twice more, as a wide band and as a portrait, so the picture carries down the page instead of stopping at the hero.",
          "A claim is never left alone: each of the 87 features has its own small product screen beside it, with rows, a chart, a chat or a line of code.",
          "A Design notes button on every page labels each section with its pattern and why it works, for a client who wants the same on their own site.",
        ],
        images: ["concepts/tara", "concepts/setu", "concepts/dvara", "concepts/deepa", "concepts/marga", "concepts/vayu", "concepts/lekha", "concepts/kala"],
      },
      {
        title: "In marble",
        kicker: "Set 03 · 4 pages, painted",
        icon: "layout",
        problem: "Most software pages keep the product below the fold and open on a slogan. This set does the opposite: the working dashboard is in the hero, and a bright painted scene is its stage.",
        thinking: [
          "Four pages, not twenty. Each needs its own scene and its own dashboard, and four good ones are better than twenty thin ones.",
          "The scenes are classical: temple fronts above the sea, a long arcade, a round temple on a rise, colonnades and a pool. They are modelled in Blender, then given a painted finish in code, with a filter that flattens the render into brush strokes and a layer of brush grain.",
          "The dashboards are live HTML, not screenshots. On Ganita the tabs switch between overview, funnels and cohorts; on Mudra between invoices, subscriptions and payouts.",
          "Two colours do the work, sky blue and warm stone, with cream sections below, steps in Roman numerals and a before and after.",
        ],
        images: ["concepts/ganita", "concepts/mudra", "concepts/sampark", "concepts/granth"],
      },
      {
        title: "In halftone",
        kicker: "Set 04 · 40 pages, drawn in code",
        icon: "chart",
        problem: "Data products tend to arrive as a dark dashboard on a gradient. This set asks how far one quiet system can go instead: a serif, a mono, hairlines and a single blue.",
        thinking: [
          "Forty data products, from market analytics to a tax provision calculator, share a serif title, a mono label, hairline rules and one blue on white.",
          "Every drawing is made in code. Ink fields such as a burst, a vortex, a terrain and a helix are drawn with NumPy and Pillow, then printed in paper, light blue and blue by one of four kinds of dither, from Floyd-Steinberg to round halftone dots.",
          "The first twenty pages each have their own layout and a working demo: a live tape, a risk surface, an allocation dial, a treemap, a lineage graph.",
          "The second twenty keep one card from the hero to the last module: a dot-matrix chart with 1D, 7D and 1M beside the page's drawing.",
        ],
        images: ["concepts/ambara", "concepts/gati", "concepts/kendra", "concepts/bindu", "concepts/ketu", "concepts/shakha", "concepts/kunda", "concepts/vega"],
      },
      {
        title: "In print",
        kicker: "Set 05 · 20 pages, two inks",
        icon: "doc",
        problem: "Software for small trades is usually sold with a stock photo and a blue button. A vet, a brewer and a garage owner deserve a page with as much character as their trade.",
        thinking: [
          "Twenty SaaS pages for trades that software tends to forget: a veterinary clinic, a restaurant kitchen, a craft brewery, a nursery, a port.",
          "Each page is printed in two spot inks on a paper stock: one bright, one dark, and a third colour only where the two overlap. There are no gradients, no shadows and no glass.",
          "The product name is set as large as the page allows and does the work of a hero image. Ten type voices are shared among the twenty names, and each name is fitted to the page width by measurement.",
          "Every page has one working figure, drawn in the same two inks: fill a day at the vet, plan a cellar at the brewery, hang a wall in a gallery. The same code draws the still picture and runs in the browser.",
          "Each name is also set in Devanagari, drawn as outlines so that no extra font is loaded.",
        ],
        images: ["concepts/paka", "concepts/jiva", "concepts/ojas", "concepts/sura", "concepts/shishu", "concepts/ratha", "concepts/svara", "concepts/sangraha"],
      },
      {
        title: "On watch",
        kicker: "Set 06 · 20 pages, drawn in code",
        icon: "lock",
        problem: "Security products are usually sold with a padlock on a dark gradient. And when the product is an AI agent, the first thing a buyer wants to know is what it is allowed to do on its own.",
        thinking: [
          "Twenty dark pages for cybersecurity agents: one that sits the night shift and sorts the alerts, one that breaks into your systems on purpose, one that keeps scammers talking, one that mends flaws in the order that matters.",
          "No two share a layout, a typeface or a drawing. Each opens on a picture made in code that runs in the browser: a round labyrinth, a bowl mended with gold, a cloud drawn as a small city, a deer in points of light. With motion turned off, each draws one still frame.",
          "Every page has a demo to work. On Vyuha you fix one thing and the routes to the customer data are counted again. On Srotas you dam a stream and see what still flows. On Kantha you switch between a real caller and a copy of the voice.",
          "Every page plays one job from start to finish, including the step where the agent stops and asks a person, and has a section on its limits: how much it may do alone.",
          "One figure on each page is real, taken from a published report, and links to where it was read. The page says that everything else on it is made up.",
        ],
        images: ["concepts/vyuha", "concepts/ropana", "concepts/maricha", "concepts/vedha", "concepts/jagara", "concepts/srotas", "concepts/sthira", "concepts/kilaka"],
      },
      {
        title: "Press start",
        kicker: "Set 07 · 20 pages, painted in pixels",
        icon: "game",
        problem: "A house mover, a children's dentist and a laundry rarely get a website anyone remembers. This set asks what happens when the page is a game about the business.",
        thinking: [
          "Twenty made-up local companies, and each site is a different kind of nineties game: a side-scroller for a tree planter, a fighting game for a hot sauce maker, a coast-road racer for fast chargers, a pinball table for an ice cream parlour.",
          "Every one can be played, and the game is the pitch. On Vahana you pack a whole flat into one van. On Mela you place stalls and watch the crowd arrive. On Matsya you cast, hook and land a fish. On Kandara you search a cellar of used books drawn in letters and symbols.",
          "The art is painted in code at a low resolution and then cut to a fixed palette, so each page keeps to its own fixed set of colours. No game, character, logo or tune from a real title is used.",
          "Each page has its own type and layout, and its controls sit on the page, so the game plays on a phone as well as a laptop. Sound stays off until you ask for it.",
          "With motion turned off, each scene is one still picture and the controls still work.",
        ],
        images: ["concepts/vanya", "concepts/tikshna", "concepts/sarathi", "concepts/mela", "concepts/vihaga", "concepts/madhura", "concepts/matsya", "concepts/kandara"],
      },
      {
        title: "Made to move",
        kicker: "Set 08 · 10 pages, animated in code",
        icon: "agent",
        problem: "Robotics companies tend to show one glossy render of the machine and a paragraph about the future. A buyer wants to see what the machine does, and to try it.",
        thinking: [
          "Ten made-up AI and robotics companies: a robot hand with touch in every fingertip, a four-legged robot for ground a wheel cannot cross, drones that check wind turbines, a field robot that burns out weeds with light, a robot for the home.",
          "Each page has its own look and its own type, from bone white with drafting lines to dark soil seen from above.",
          "Every page opens on a drawing that moves, made in code on a canvas: the hand closing round an egg, the robot finding its feet, a wall of small practice worlds running at once.",
          "And every page has something to try. Hand Hasta an egg, a wrench or a raspberry. Raise the ground under Krama. Draw a movement on Chhaya and the arm repeats it. Slide Shyena's drone along the blade.",
          "With motion turned off, each scene is one still picture and the controls still work.",
        ],
        images: ["concepts/hasta", "concepts/krama", "concepts/chhaya", "concepts/lochana", "concepts/bharika", "concepts/shyena", "concepts/halika", "concepts/sevaka"],
      },
      {
        title: "Checked like a product",
        kicker: "Audits on every page",
        icon: "shield",
        problem: "Concept work is usually judged on one desktop screenshot. Real visitors arrive on a small phone, a short laptop or a tablet held sideways.",
        thinking: [
          "A script opens all 154 pages and the home page on a desktop and on a phone and checks what a visitor would notice: that the page loads, that nothing on it fails to load, that no script throws, that nothing scrolls sideways, that no picture is broken and that the page says it is a design concept.",
          "For the first set, an audit script also scrolls every page at nineteen real screen sizes, from a 320-pixel phone to a wide monitor, and reports text that is clipped, covered or off the screen.",
          "A second pass presses every button and drags every slider to both ends before checking again.",
          "A third check looks at what is painted behind every line of text and reports words that sit on a picture, or on a ground too close to their own colour.",
        ],
        images: ["concept-phones"],
      },
    ],
    decisions: [
      {
        title: "Eight looks, and one system for each",
        problem: "One look repeated 154 times shows depth but not range, and 154 one-off designs would not look like one studio's work.",
        alt: "Keep to one look, or design every page from a blank sheet.",
        choice: "Eight sets, each a different way of making the picture, and inside each set one written system: a shared stylesheet or a generator, with every page adding only its product, words, colours and pictures.",
        why: "A visitor finds a page near their own taste as well as their own industry, and the last page of a set is as careful as the first.",
      },
      {
        title: "Make the pictures instead of buying them",
        problem: "Stock imagery is fast, but it makes a page look like every other page and cannot be changed to fit.",
        alt: "Licensed photos, downloaded device mock-ups or an image generator.",
        choice: "Every picture is made for its page: modelled and rendered in Blender, drawn and dithered in code, or set in type and two inks.",
        why: "A picture can be reframed when a caption needs the space, and nothing on a page is borrowed.",
      },
      {
        title: "Say it is a concept, on every page",
        problem: "A convincing page for a made-up bank or clinic could mislead someone who lands on it from a search.",
        alt: "Leave the pages unlabelled so they look like live businesses.",
        choice: "Every page says on the page that it is a FynoLabs design concept, with no real client logos and no invented testimonials.",
        why: "The work is meant to show craft, and it only does that if nobody has to wonder whether it is real.",
      },
    ],
    features: [
      { icon: "layout", title: "154 pages in eight sets", text: "Three dimensions, film, marble, halftone, print, code, pixels and motion: eight ways to make a page, across twelve industries." },
      { icon: "box", title: "Pictures made for each page", text: "Rendered in Blender, drawn and dithered in code, or set in type and two inks. No stock, no image generator." },
      { icon: "spark", title: "Something to use on the page", text: "A demo, a live widget, a chart or a figure that answers when you move it." },
      { icon: "shield", title: "Checked on desktop and phone", text: "Every page is opened by a script before it goes live, and the first set is audited at nineteen sizes." },
      { icon: "link", title: "One home page", text: "concepts.fynolabs.si lists all 154 by set and by industry." },
    ],
    system: [
      { name: "Pages", items: ["HTML and CSS", "Vite build", "Pages generated from data"] },
      { name: "Motion", items: ["GSAP and ScrollTrigger", "Lenis", "Reduced-motion states"] },
      { name: "Pictures", items: ["Blender, scripted in Python", "NumPy and Pillow dithering", "SVG figures in two inks", "Canvas drawings in the browser", "Pixel art cut to a fixed palette"] },
      { name: "Checks", items: ["Playwright audits", "Desktop and phone on every page", "Legibility check"] },
      { name: "Hosting", items: ["Vercel", "One domain, 20 subdomains"] },
    ],
    outcome: [
      "154 concept pages and a home page, live at concepts.fynolabs.si. The twenty pages of the first set each have their own subdomain.",
      "Eight sets, each with its own look and its own way of making a picture: 3D renders, scenes lit like film, painted scenes, drawings dithered in code, print in two inks, drawings that run in the browser, pixel art you can play and drawings that move.",
      "Every picture made for its page, with no stock imagery, no image generator and no borrowed device mock-ups.",
      "Something to use on nearly every page: a demo, a live widget, a chart or a figure that answers when you move it.",
      "Every page opened by a script on a desktop and on a phone before release, and all twenty pages of the first set clean in the overflow audit at nineteen screen sizes.",
      "Every page labelled as a design concept, with no real client names and no invented testimonials.",
    ],
    learned: [
      "A written system is what lets the twentieth page be as careful as the first.",
      "One caption sitting over a picture was caught by eye. A script written that day found the others, at screen sizes nobody tries by hand.",
      "One thing a visitor can do is worth more than three more sections of description.",
    ],
  },
};
