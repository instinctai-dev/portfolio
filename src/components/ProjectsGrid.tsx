"use client";
import { useState } from "react";
import { categories, projects, type Category } from "@/data/projects";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {categories.map((c) => {
          const n = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                cat === c ? "border-brand bg-brand text-bg font-semibold" : "border-line bg-panel text-white/80 hover:border-brand/60"
              }`}
            >
              {c} <span className="opacity-70">({n})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.07}>
            <ProjectCard p={p} className="h-full" sizes="(min-width:1280px) 280px, (min-width:640px) 45vw, 95vw" />
          </Reveal>
        ))}
      </div>
    </>
  );
}
