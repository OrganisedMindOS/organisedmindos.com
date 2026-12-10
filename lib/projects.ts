// One list of projects, used by both the public page and the hub.
// Progress, statuses, work orders and workers are sample content for now.

export type Project = {
  id: "web" | "sdu" | "site";
  name: string;
  team: string;
  site: string;
  db: string;
  pct: number;
  ring: string;
  glow: string;
  url: string;
  // Public page
  kind: string;
  blurb: string;
  publicLink: string;
  publicUrl: string;
  tint: string;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "web",
    name: "GSLA Web App",
    team: "Team GSLA",
    site: "gsla-webapp",
    db: "DB Prod + Dev",
    pct: 25,
    ring: "#2997FF",
    glow: "#0A4FBF",
    url: "https://vercel.com/gsla/gsla-webapp",
    kind: "Web app",
    blurb: "Forms connected to one database, with four levels of user access.",
    publicLink: "Case study",
    publicUrl: "#work",
    tint: "#EAF2FE",
    accent: "#0066CC",
  },
  {
    id: "sdu",
    name: "GSLA New SDU",
    team: "Team OrganisedMindsOS",
    site: "gsla-new-sdu.vercel.app",
    db: "DB not checked",
    pct: 17,
    ring: "#FF9F0A",
    glow: "#8A4A00",
    url: "https://gsla-new-sdu.vercel.app",
    kind: "Website",
    blurb: "A new site for GSLA, live at gsla-new-sdu.vercel.app.",
    publicLink: "Visit site",
    publicUrl: "https://gsla-new-sdu.vercel.app",
    tint: "#FEF3E6",
    accent: "#A35200",
  },
  {
    id: "site",
    name: "GSLA Website",
    team: "Team OrganisedMindsOS",
    site: "www.gsla.gi",
    db: "DB not checked",
    pct: 50,
    ring: "#BF5AF2",
    glow: "#5E1F8A",
    url: "https://wwwgslagi.vercel.app",
    kind: "Website",
    blurb: "The public site at www.gsla.gi, rebuilt and hosted on Vercel.",
    publicLink: "Visit site",
    publicUrl: "https://wwwgslagi.vercel.app",
    tint: "#F1ECFB",
    accent: "#7A3FB8",
  },
];

// Public page order: web app first, then the two websites.
export const publicOrder: Project["id"][] = ["web", "site", "sdu"];

export const stats = [
  { value: "30%", label: "Overall progress" },
  { value: "6 / 20", label: "Deliverables done" },
  { value: "4", label: "AI workers active" },
];

export type WorkCard = { project: Project["id"]; title: string; done?: boolean };

export const workColumns: { title: string; cards: WorkCard[] }[] = [
  {
    title: "To do",
    cards: [
      { project: "web", title: "Row Level Security on every table" },
      { project: "sdu", title: "Connect the custom domain" },
    ],
  },
  {
    title: "Doing",
    cards: [
      { project: "web", title: "Permissions matrix for the 4 tiers" },
      { project: "sdu", title: "Architecture overview" },
    ],
  },
  {
    title: "Done",
    cards: [
      { project: "web", title: "Data model", done: true },
      { project: "site", title: "README", done: true },
    ],
  },
];

export type WorkerStatus = "work" | "wait" | "done";

export const workers: { name: string; task: string; status: WorkerStatus; color: string }[] = [
  { name: "Builder", task: "Permissions matrix · GSLA Web App", status: "work", color: "#2997FF" },
  { name: "Reviewer", task: "Checked the data model", status: "done", color: "#30D158" },
  { name: "Docs writer", task: "Architecture overview · New SDU", status: "work", color: "#FF9F0A" },
  { name: "Researcher", task: "Needs the domain name to continue", status: "wait", color: "#BF5AF2" },
];

export const workerStatus: Record<WorkerStatus, { label: string; ink: string }> = {
  work: { label: "Working", ink: "#FFD60A" },
  wait: { label: "Needs you", ink: "#FF6961" },
  done: { label: "Receipt in", ink: "#30D158" },
};
