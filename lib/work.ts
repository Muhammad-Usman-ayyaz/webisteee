export type WorkLink = { label: string; href: string };

export type Work = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  points: string[];
  stack: string[];
  links: WorkLink[];
  /** File name (no extension) of a screenshot in /public/work. The card falls back to a drawn panel if it is missing. */
  shot: string;
  note?: string;
};

/** Projects built for clients. Client names are withheld. */
export const clientWork: Work[] = [
  {
    slug: "pharmaflow",
    tag: "Client work",
    title: "PharmaFlow",
    summary: "Sales, orders and field-team software for a pharmaceutical distributor, in three connected portals.",
    points: [
      "Role-based access: a salesperson, a manager, an admin and a pharmacy each see their own screens.",
      "Orders, payments, returns and claims, with field-team visits shown on a map.",
      "A built-in assistant answers questions about the user's own data, read-only.",
    ],
    stack: ["React", "NestJS", "PostgreSQL", "Prisma", "Leaflet"],
    links: [
      { label: "Employee portal", href: "https://pharmaflow-demo-web.vercel.app" },
      { label: "Management portal", href: "https://pharmaflow-demo-management.vercel.app" },
      { label: "Pharmacy portal", href: "https://pharmaflow-demo-client.vercel.app" },
    ],
    shot: "pharmaflow",
    note: "The public demo uses invented data. Each login page has a demo logins panel. The demo server sleeps when idle, so the first page can take up to a minute.",
  },
  {
    slug: "resume-builder",
    tag: "Client work",
    title: "AI Resume Builder",
    summary: "A resume builder with an ATS checker that scores a resume against a job description, then suggests fixes.",
    points: [
      "Resume editor with templates and PDF export.",
      "ATS checker: scores a resume, suggests improvements and re-scores it.",
      "A marketing landing page for new visitors.",
    ],
    stack: ["React", "Express", "FastAPI", "Gemini", "Next.js"],
    links: [
      { label: "Try it live", href: "https://cvbuilder-chi-three.vercel.app/" },
      { label: "See the code", href: "https://github.com/Muhammad-Usman-ayyaz/cvbuilder" },
    ],
    shot: "resume-builder",
  },
  {
    slug: "pos",
    tag: "Client work",
    title: "Point of sale for a pesticide shop",
    summary: "A desktop app for a pesticide, fertilizer and seed shop that keeps working without internet.",
    points: [
      "Sales and stock by batch and pack size, with returns.",
      "A credit ledger (khata) for farmers.",
      "Runs in English and Urdu, with its own backups. A Windows installer has been built.",
    ],
    stack: ["Electron", "TypeScript", "SQLite", "React"],
    links: [],
    shot: "pos",
    note: "Built for a client's shop. The client's name is withheld.",
  },
];

/** Smaller things we built on our own. */
export const alsoBuilt: Work[] = [
  {
    slug: "stormcost",
    tag: "Competition",
    title: "StormCost: predicting storm damage",
    summary:
      "A machine-learning competition to predict how much property damage a storm causes, in US dollars. Our two-person team, Zenith, finished 9th on the private leaderboard using blended models.",
    points: [],
    stack: ["Python", "Machine learning", "Ensembles"],
    links: [],
    shot: "stormcost",
  },
  {
    slug: "treasure-hunt",
    tag: "Founder project",
    title: "Treasure hunt game",
    summary: "A Java treasure-hunt game with illustrated scenes. A small one, and a fun one.",
    points: [],
    stack: ["Java", "Maven"],
    links: [{ label: "See the code", href: "https://github.com/Muhammad-Usman-ayyaz/final-project" }],
    shot: "treasure-hunt",
  },
];
