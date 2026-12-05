import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ p, className = "", sizes = "(min-width:1024px) 280px, (min-width:640px) 45vw, 78vw" }: {
  p: Project; className?: string; sizes?: string;
}) {
  const liveWeb = p.live && !p.live.startsWith("https://t.me") ? p.live : null;
  return (
    <div data-card className={`relative ${className}`}>
      <Link
        href={`/projects/${p.id}`}
        className="group card shine block h-full overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-glow"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-black">
          <Image src={p.image} alt={p.title} fill sizes={sizes}
                 className="object-cover object-top transition duration-500 group-hover:scale-105" />
          <span className="absolute left-3 top-3 rounded-md bg-bg/80 px-2 py-1 text-[10px] font-semibold text-brand backdrop-blur">
            {p.category}
          </span>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold">{p.title}</h3>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-white/70 transition group-hover:border-brand group-hover:bg-brand group-hover:text-bg">
              <ArrowUpRight size={14} />
            </span>
          </div>
          <p className="mt-2 line-clamp-3 min-h-[3.9em] text-xs leading-relaxed text-muted">{p.desc}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-md border border-line bg-white/5 px-2 py-1 text-[10px] text-white/70">{t}</span>
            ))}
          </div>
        </div>
      </Link>
      {liveWeb && (
        <a href={liveWeb} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} live site`}
           className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-md bg-brand px-2 py-1 text-[10px] font-bold text-bg shadow-glow transition hover:bg-brand-dark">
          Live <ExternalLink size={10} />
        </a>
      )}
    </div>
  );
}
