import type { CaseContent } from "./types";

/**
 * Strongroom: Prashant's own finance app (Nov 2026). Facts from the app's README and launch notes.
 * Screens are from the live site's sample-data mode ("the figures here are invented"). No real money data.
 */
export const content: Record<string, CaseContent> = {
  strongroom: {
    tagline: "A money book for India: every account, the whole April-to-March year, on one page",
    summary:
      "Strongroom is a personal finance app for people in India. You add your accounts, import a bank statement or just say what you spent, and see your whole financial year in one place. I designed and built it end to end: the product, the 3D vault interface, the live drawings, the voice entry, the database and the iPhone and Android builds.",
    seo: {
      title: "Strongroom: finance app design and build",
      description:
        "Strongroom, a finance app for India with voice entry, statement import and a 3D vault interface. Designed and built by product engineer Prashant Kumar Singh.",
      keywords: [
        "personal finance app design case study",
        "fintech app UI design",
        "finance app for India",
        "React and Supabase app developer",
        "voice expense tracker",
        "product designer and developer for fintech",
      ],
    },
    context: {
      problem:
        "Most money apps are built around the calendar year and US-style statements, ask for bank logins before they show anything, and bury the one number people want under charts. In India the year runs April to March, amounts read in lakh and crore, and every bank exports a statement in a different shape. I wanted an app that answers “where did the money go this year?” in one glance, and that people trust with their numbers.",
      audience: [
        { who: "Salaried people", need: "See what came in, what went out and what they kept this financial year." },
        { who: "Households", need: "Keep salary, cash and card accounts in one place without linking a bank login." },
        { who: "People on the move", need: "Log a spend in seconds on the phone, in the words they would use anyway." },
      ],
      goals: [
        "One number, then the whole year, without digging",
        "Import any bank’s CSV without fixing it by hand",
        "Adding a spend faster than opening a notes app",
        "Private by design: your data, export or delete any time",
      ],
    },
    approach: [
      { title: "Start from my own dashboard", text: "Strongroom grew out of the finance dashboard I used for my own money. I kept what worked (the year view, the big numbers, the plain sentences) and rebuilt it for anyone." },
      { title: "Pick a world, not a theme", text: "The interface is a bank’s locker room: a vault door, one safe per account, buttons that press in. 3D is spent only on real objects; lists stay plain and fast." },
      { title: "Phone first, then the desk", text: "Most people will use it on a phone, so the phone is the base design. Wider screens get the big figures and side-by-side views." },
      { title: "Test like it holds money", text: "Unit tests on the money, date and CSV logic, click-through checks of every flow, and security checks that one person can never see another’s rows." },
    ],
    journey: {
      title: "From a statement to the year",
      steps: ["Try with sample data", "Create an account", "Import a statement", "See the year", "Add by voice"],
      key: 3,
    },
    structure: {
      root: "Strongroom",
      groups: [
        { name: "Home", items: ["The vault", "This month", "The year so far"] },
        { name: "Year", items: ["April to March", "Came in, went out, kept", "Categories"] },
        { name: "Transactions", items: ["Ledger", "Import", "Add by voice"] },
        { name: "Accounts", items: ["Safes", "Balances", "Settings and export"] },
      ],
    },
    chapters: [
      {
        title: "The vault",
        kicker: "Home: one number first",
        icon: "lock",
        problem: "People open a money app to answer one question: how much do I have? Most apps answer it with a dashboard of tiles. I wanted the answer to feel like opening a safe.",
        thinking: [
          "The home screen is a steel vault door. The wheel turns, the door swings open in 3D and the balance counts up inside. It plays once per visit, not on every page change, so it stays a moment and never becomes a wait.",
          "Under the number sits one plain sentence (“Everything in 2 accounts, as of today”) and a link that explains where the number comes from. A total you can’t trace is a total you don’t trust.",
          "The vault, the safes and the buttons are all CSS and SVG, with no images, so they stay sharp on any screen and switch between the dark and light themes.",
        ],
        images: ["strongroom/02", "strongroom/01"],
      },
      {
        title: "Drawings that are the data",
        kicker: "Every screen is a machine",
        icon: "chart",
        problem: "Charts tell people what happened, but few people read them. I wanted each screen to show the numbers as a physical thing you understand at a glance.",
        thinking: [
          "Each section has a live isometric figure drawn from your own numbers: a beam balance tips toward what came in or what went out this month, a pen plotter prints one bar per month of the year, a chest of drawers opens each drawer as far as the money in it, and each account is a safe as tall as its balance.",
          "The figures come from my own isometric illustration engine, the same one I use for my posts, ported into the app so they redraw from real data instead of being static art.",
          "Charts stay honest: bars to scale, labelled, with a “Show as table” switch. On a phone the small tags on a figure are dropped and the reading moves into a card under it, so nothing important is too small to read.",
        ],
        images: ["strongroom/03", "strongroom/04", "strongroom/05", "strongroom/07"],
      },
      {
        title: "Say it the way you’d say it",
        kicker: "Voice entry, checked before it saves",
        icon: "voice",
        problem: "Logging a spend is the habit that makes or breaks a finance app. If it takes longer than five seconds, people stop.",
        thinking: [
          "A mic key sits beside Add. You say “spent 450 on Swiggy yesterday from HDFC” or “salary from Acme 85,000”, and the add form opens filled in, with the fields it filled marked.",
          "Nothing is saved until you tap Save. Voice fills the form; it never writes to your ledger on its own, so a misheard number costs a tap, not a wrong balance.",
          "It reads amounts in digits or words with k, lakh and crore, dates like “yesterday” or “last Monday”, the account and the category, and common Hinglish (“salary aayi 85000”). The matching happens on the device, and if the microphone is blocked you can type the same sentence.",
        ],
        images: ["strongroom/08"],
      },
      {
        title: "A statement in, a year out",
        kicker: "Import and the ledger",
        icon: "upload",
        problem: "Every bank exports a statement differently: one amount column, separate withdrawal and deposit columns, a Dr/Cr column, lines of text above the headings. People shouldn’t have to clean a file to use an app.",
        thinking: [
          "You drop in the CSV from your bank’s website. The columns are recognised for you, and you check them before anything is added.",
          "Lines you already imported are skipped, so importing the same file twice adds nothing, and a whole import can be undone in one step.",
          "The ledger stays plain and quick: search by description, note or category, filter by month, and money in shows in green with a plus sign. On a phone the filters fold behind one button so the first transaction is on the first screen.",
        ],
        images: ["strongroom/06"],
      },
    ],
    decisions: [
      {
        title: "Spend the 3D on real objects only",
        problem: "A heavy 3D style makes a product memorable, but it can make everyday tasks slow and tiring.",
        alt: "A 3D look on every element, lists and forms included.",
        choice: "3D only for things that are real objects (the vault, a safe, a button, a plate); lists, forms and tables stay flat and fast.",
        why: "People remember the vault, and they still find a transaction in a second.",
      },
      {
        title: "Statements before bank logins",
        problem: "Linking a bank account is the fastest way to get data in, and the fastest way to lose a new user’s trust.",
        alt: "Bank-feed sign-in on day one.",
        choice: "Start with CSV import, manual entry and voice, plus a sample-data mode that needs no account at all.",
        why: "People can see exactly what the app does with their numbers before they give it any. Bank feeds can come later, once it has earned that.",
      },
      {
        title: "One codebase for web, iPhone and Android",
        problem: "Three separate apps would triple the work for one person and let the designs drift apart.",
        alt: "Native apps built separately for each platform.",
        choice: "A phone-first web app that installs from the browser, wrapped with Capacitor for the iPhone and Android, with native speech, share sheet and haptics where they matter.",
        why: "One design system and one set of tests cover every platform, and the website is live while the store builds go through review.",
      },
    ],
    features: [
      { icon: "lock", title: "The vault", text: "Your total balance, behind a door that opens once per visit." },
      { icon: "calendar", title: "Indian financial year", text: "April to March, with amounts in lakh and crore." },
      { icon: "upload", title: "Statement import", text: "Any bank’s CSV, with duplicates skipped and one-step undo." },
      { icon: "voice", title: "Add by voice", text: "Say a spend in English or Hinglish; check the form, then save." },
      { icon: "shield", title: "Private by design", text: "Row-level security, CSV export and delete-my-account in Settings." },
    ],
    system: [
      { name: "Interface", items: ["React", "TypeScript", "Tailwind CSS", "CSS and SVG 3D"] },
      { name: "Figures", items: ["Isometric drawing engine", "Live SVG from data"] },
      { name: "Data", items: ["Supabase Auth", "PostgreSQL with row-level security"] },
      { name: "Apps", items: ["Installable web app", "Capacitor for iPhone and Android", "Vercel"] },
    ],
    outcome: [
      "Live at strongroom.fynolabs.si, with sign-in by email or Google and a sample-data mode that needs no account.",
      "iPhone and Android apps set up from the same code with Capacitor, with native speech, share-sheet export and haptics.",
      "62 unit tests on the money, date, CSV, voice and quick-add logic, plus 43 click-through checks of every flow in both themes.",
      "28 security checks through the public API: signed-out visitors get nothing and nobody can read another person’s rows.",
      "Phone-first layout checked at 320, 360 and 390 px: 44 px touch targets, 16 px field text, reduced motion honoured.",
    ],
    learned: [
      "A strong visual world makes a product memorable, but only if the boring screens stay fast.",
      "Voice entry works when it fills a form you check, not when it writes data on its own.",
      "Trust in a money app is designed: a traceable total, a sample mode and a delete button do more than any badge.",
    ],
  },
};
