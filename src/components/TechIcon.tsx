import type { ComponentType } from "react";
import {
  SiNextdotjs, SiReact, SiNodedotjs, SiTypescript, SiPostgresql, SiDocker, SiJavascript, SiMongodb,
  SiTailwindcss, SiElectron, SiTauri, SiN8N, SiPython, SiDjango, SiLaravel, SiSpringboot, SiFlutter,
  SiSwift, SiKotlin, SiMysql, SiRedis, SiKubernetes, SiGit, SiGithub, SiFirebase, SiLinux,
  SiOpensourceinitiative, SiPostman, SiFastapi, SiExpress, SiSupabase, SiGithubactions, SiCapacitor,
  SiRust, SiSqlite, SiNestjs, SiTelegram, SiWhatsapp, SiNginx, SiGnubash, SiDart, SiGraphql, SiVite,
} from "react-icons/si";
import { FaAws, FaJava, FaWindows } from "react-icons/fa6";
import { Brain, Terminal } from "lucide-react";

type Ico = ComponentType<{ className?: string }>;

const map: Record<string, { C: Ico; color: string }> = {
  react: { C: SiReact, color: "#61dafb" },
  rn: { C: SiReact, color: "#61dafb" },
  next: { C: SiNextdotjs, color: "#ffffff" },
  node: { C: SiNodedotjs, color: "#6cc24a" },
  ts: { C: SiTypescript, color: "#3b82f6" },
  js: { C: SiJavascript, color: "#f7df1e" },
  pg: { C: SiPostgresql, color: "#5b9bd5" },
  mongo: { C: SiMongodb, color: "#47a248" },
  tailwind: { C: SiTailwindcss, color: "#38bdf8" },
  docker: { C: SiDocker, color: "#2496ed" },
  aws: { C: FaAws, color: "#ff9900" },
  electron: { C: SiElectron, color: "#9feaf9" },
  tauri: { C: SiTauri, color: "#ffc131" },
  n8n: { C: SiN8N, color: "#ea4b71" },
  termux: { C: Terminal, color: "#4ade80" },
  api: { C: SiPostman, color: "#ff6c37" },
  python: { C: SiPython, color: "#ffd43b" },
  django: { C: SiDjango, color: "#44b78b" },
  laravel: { C: SiLaravel, color: "#ff2d20" },
  spring: { C: SiSpringboot, color: "#6db33f" },
  flutter: { C: SiFlutter, color: "#54c5f8" },
  dart: { C: SiDart, color: "#4fc3f7" },
  swift: { C: SiSwift, color: "#fa7343" },
  kotlin: { C: SiKotlin, color: "#a97bff" },
  java: { C: FaJava, color: "#f89820" },
  mysql: { C: SiMysql, color: "#5aa9d6" },
  redis: { C: SiRedis, color: "#dc382d" },
  sqlite: { C: SiSqlite, color: "#5eb3e8" },
  k8s: { C: SiKubernetes, color: "#5b8def" },
  git: { C: SiGit, color: "#f05032" },
  github: { C: SiGithub, color: "#ffffff" },
  firebase: { C: SiFirebase, color: "#ffca28" },
  linux: { C: SiLinux, color: "#fcc624" },
  windows: { C: FaWindows, color: "#00a4ef" },
  ai: { C: Brain, color: "#2ee6c8" },
  opensource: { C: SiOpensourceinitiative, color: "#3da639" },
  express: { C: SiExpress, color: "#e5e7eb" },
  fastapi: { C: SiFastapi, color: "#14b8a6" },
  nest: { C: SiNestjs, color: "#e0234e" },
  graphql: { C: SiGraphql, color: "#e10098" },
  supabase: { C: SiSupabase, color: "#3ecf8e" },
  actions: { C: SiGithubactions, color: "#2088ff" },
  capacitor: { C: SiCapacitor, color: "#53b9ff" },
  rust: { C: SiRust, color: "#dea584" },
  telegram: { C: SiTelegram, color: "#26a5e4" },
  whatsapp: { C: SiWhatsapp, color: "#25d366" },
  nginx: { C: SiNginx, color: "#22c55e" },
  bash: { C: SiGnubash, color: "#4eaa25" },
  vite: { C: SiVite, color: "#a78bfa" },
};

export default function TechIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const it = map[name];
  if (!it) return null;
  const { C, color } = it;
  return (
    <span style={{ color }} className="inline-flex">
      <C className={className} />
    </span>
  );
}
