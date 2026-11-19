import type { CaseContent } from "./types";

/** Businesses Prashant co-founded or builds as a partner (from Nov 2026). Facts only from the live sites. */
export const content: Record<string, CaseContent> = {
  alloblue: {
    tagline: "A business number for small teams, with an AI receptionist for missed calls",
    summary:
      "AlloBlue gives a small US team one business number, a shared conversation hub and Eva, an AI receptionist that answers when nobody can. I co-founded it and work on the product: what Eva may say, how a missed call reaches the team, and a setup that takes about five minutes.",
    seo: {
      title: "AlloBlue: AI receptionist for small teams",
      description:
        "AlloBlue is a business phone line with Eva, an AI receptionist for small US teams, co-founded by product designer and developer Prashant Kumar Singh.",
      keywords: [
        "AI receptionist for small business",
        "business phone number for small teams",
        "AI answering service",
        "missed call AI assistant",
        "virtual receptionist app",
        "product designer and developer founder",
      ],
    },
    context: {
      problem:
        "A small team can’t always pick up. A plumber is under a sink, a cleaner is on a job, and the call that would have booked the work goes to voicemail. Big phone systems solve this with hardware, IT help and a receptionist a small team can’t afford.",
      audience: [
        { who: "Service trades", need: "Catch the call that books the job while their hands are busy." },
        { who: "Small teams", need: "Share one business number and see every conversation in one place." },
        { who: "Owners", need: "Know what each caller wanted without listening to every recording." },
      ],
      goals: [
        "No customer sent to voicemail",
        "A working business number in about five minutes",
        "An AI receptionist that never makes things up",
        "One clear monthly price",
      ],
    },
    approach: [
      { title: "Start from the missed call", text: "I wrote down what happens when a small team can’t answer: who calls, what they want, and what the owner needs to know afterwards. That became the brief for Eva." },
      { title: "Decide what Eva may say", text: "Eva works only from the information the business gives her. Anything else she passes to the team with a summary, instead of guessing." },
      { title: "Make setup the product", text: "Setup had to work without hardware or IT help. It comes down to the steps that matter: pick a number, add the team, tell Eva the basics." },
      { title: "Price it simply", text: "One plan at $39 a month covers three users, one US number and 100 Eva minutes. Extra users and numbers are small add-ons, so the price is easy to explain." },
    ],
    journey: {
      title: "From a missed call to a callback",
      steps: ["Customer calls", "Team can’t answer", "Eva picks up", "Summary to the team", "Team calls back"],
      key: 2,
    },
    structure: {
      root: "AlloBlue",
      groups: [
        { name: "Calls", items: ["Business number", "Transcripts", "Summaries"] },
        { name: "Conversation hub", items: ["Shared inbox", "Call history"] },
        { name: "Eva", items: ["Business info", "Hand-off to the team", "Minutes"] },
        { name: "Team", items: ["Users", "Numbers", "Plan"] },
      ],
    },
    decisions: [
      {
        title: "Eva answers only when you can’t",
        problem: "An AI that answers every call puts a machine between a small business and its regular customers.",
        alt: "An AI-first line where Eva picks up every call.",
        choice: "The team answers first, and Eva steps in only when nobody can.",
        why: "Customers who reach a person stay with a person. Eva covers the gaps instead of replacing the team.",
      },
      {
        title: "Eva speaks only from what you give her",
        problem: "A receptionist that guesses opening hours or prices can cost a business a customer.",
        alt: "A general AI assistant that answers anything a caller asks.",
        choice: "Eva uses only the information the business provides and passes every other question to the team.",
        why: "A short, true answer and a quick callback beat a confident wrong one.",
      },
      {
        title: "One plan instead of tiers",
        problem: "Phone pricing is usually per minute, per seat and per feature, which is hard for a small business to predict.",
        alt: "Three tiers with different feature sets.",
        choice: "One plan at $39 a month with 3 users, a US number and 100 Eva minutes, plus $9 per extra user and $5 per extra number.",
        why: "A small business owner can work out the monthly cost in their head before signing up.",
      },
    ],
    features: [
      { icon: "phone", title: "Business number", text: "A US business number for the whole team, ready in about five minutes." },
      { icon: "agent", title: "Eva, AI receptionist", text: "Answers when nobody can, using only what the business has told her." },
      { icon: "doc", title: "Summaries and transcripts", text: "Every call gets an AI summary and a transcript." },
      { icon: "chat", title: "Conversation hub", text: "One shared place where the team sees every conversation." },
      { icon: "users", title: "Made for small teams", text: "Three users included, more for $9 a month each, with no hardware or IT help." },
    ],
    outcome: [
      "AlloBlue is live at alloblue.com for businesses in the US, in English.",
      "One plan: $39 a month for 3 users, 1 US number and 100 Eva minutes, monthly with no commitment.",
      "Eva answers missed calls and the team gets a summary and transcript of each one.",
      "Setup takes about five minutes, with no hardware.",
    ],
    learned: [
      "For a small business, the call nobody answers is the most expensive call of the day.",
      "An AI receptionist earns trust by saying less: only what it knows, then a hand-off.",
      "Simple pricing is a product decision, not just a marketing one.",
    ],
  },
};
