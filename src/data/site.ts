import { projects } from "./projects";
// All site content lives here. Projects are in projects.ts.

export const profile = {
  name: "Mohamed Nitro",
  role: "Developer",
  email: "mohamed.nitro.dev@gmail.com",
  phone: "+201095097334",
  location: "Cairo, Egypt",
  github: "https://github.com/mohamedghanem-dev",
};

export const stats = [
  { value: String(projects.length), label: "Projects Shown" },
  { value: String(projects.filter((p) => p.live && !p.live.startsWith("https://t.me")).length), label: "Live Websites" },
  { value: "AR + EN", label: "Arabic-first, RTL" },
  { value: "Cairo", label: "Based in Egypt" },
];

export const techStack: [id: string, name: string][] = [
  ["next", "Next.js"], ["react", "React"], ["ts", "TypeScript"], ["js", "JavaScript"], ["node", "Node.js"],
  ["python", "Python"], ["flutter", "Flutter"], ["telegram", "Telegram Bots"], ["n8n", "n8n"], ["termux", "Termux"],
  ["supabase", "Supabase"], ["firebase", "Firebase"], ["mongo", "MongoDB"], ["docker", "Docker"], ["github", "GitHub"],
];

export const skillGroups = [
  {
    title: "Web",
    icon: "layout",
    desc: "Arabic-first sites and stores, right-to-left layouts.",
    items: [["next", "Next.js"], ["react", "React"], ["ts", "TypeScript"], ["js", "JavaScript"], ["tailwind", "Tailwind CSS"]],
  },
  {
    title: "Backend & Data",
    icon: "server",
    desc: "APIs and databases behind the sites.",
    items: [["node", "Node.js"], ["express", "Express"], ["python", "Python"], ["mongo", "MongoDB"], ["supabase", "Supabase"], ["firebase", "Firebase"]],
  },
  {
    title: "Bots & Automation",
    icon: "workflow",
    desc: "Telegram bots and workflows that save time.",
    items: [["telegram", "Telegram Bots"], ["n8n", "n8n"], ["termux", "Termux"], ["api", "Webhooks & APIs"]],
  },
  {
    title: "Apps & Tooling",
    icon: "phone",
    desc: "Mobile and desktop apps, shipped with Docker and GitHub.",
    items: [["flutter", "Flutter"], ["electron", "Electron"], ["docker", "Docker"], ["git", "Git"], ["github", "GitHub"]],
  },
] as const;

export const services = [
  { icon: "code", title: "Websites & Web Apps", desc: "Arabic and English sites, stores and small platforms." },
  { icon: "workflow", title: "Telegram Bots", desc: "Bots that deliver content, search catalogs or answer users." },
  { icon: "workflow", title: "Automation", desc: "n8n workflows and scripts for repetitive work." },
  { icon: "phone", title: "Mobile & PWA Apps", desc: "Flutter apps and installable web apps." },
];
