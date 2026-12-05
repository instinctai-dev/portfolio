import path from "node:path";
import sharp from "sharp";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Layers, Briefcase, Globe, Activity } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/site";
import Carousel from "@/components/Carousel";
import ProjectCard from "@/components/ProjectCard";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getProject(id);
  return { title: p ? `${p.title} — Mohamed Nitro` : "Project" };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const p = getProject(id);
  if (!p) notFound();

  const meta = await sharp(path.join(process.cwd(), "public", p.images[0])).metadata();
  const ratio = (meta.width ?? 16) / (meta.height ?? 10);

  const i = projects.findIndex((x) => x.id === p.id);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const related = projects.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

  const info = [
    [Briefcase, "Role", p.role],
    [Activity, "Status", p.status],
    [Globe, "Language", p.language],
    [Layers, "Category", p.category],
  ] as const;

  return (
    <main className="container-x py-10">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-brand">
        <ArrowLeft size={14} /> All projects
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="rounded-md border border-brand/30 bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">{p.category}</span>
        <span className="text-xs text-muted">{i + 1} / {projects.length}</span>
      </div>
      <h1 className="mt-3 text-3xl font-extrabold md:text-5xl">{p.title}</h1>
      <p className="mt-3 max-w-2xl text-white/75">{p.desc}</p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* الصورة الكاملة */}
        <div className="min-w-0">
          <div className={ratio < 1 ? "lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-8" : ""}>
          <Carousel images={p.images} alt={p.title} ratio={ratio} />
          <div className="min-w-0 lg:[&>section:first-child]:mt-0">

          <section className="mt-10">
            <h2 className="text-xl font-bold">Overview</h2>
            <p className="mt-3 leading-relaxed text-white/75">{p.overview}</p>
          </section>

          {p.note && <p className="mt-6 text-xs text-muted">{p.note}</p>}

          <section className="mt-10">
            <h2 className="text-xl font-bold">Key Features</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="card flex items-start gap-3 p-4 text-sm text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand"><Check size={12} /></span>
                  {f}
                </li>
              ))}
            </ul>
          </section>
          </div>
          </div>

        </div>

        {/* الشريط الجانبي */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <h3 className="font-semibold">Project Info</h3>
            <dl className="mt-4 space-y-4">
              {info.map(([I, k, v]) => (
                <div key={k} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand"><I size={15} /></span>
                  <div>
                    <dt className="text-[11px] text-muted">{k}</dt>
                    <dd className="text-sm">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <h3 className="mt-6 font-semibold">Tech Stack</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md border border-line bg-white/5 px-2.5 py-1 text-xs text-white/80">{t}</span>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary justify-center"><ExternalLink size={15} /> {p.liveLabel ?? "Visit live site"}</a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center">Source on GitHub</a>
              )}
              <a href={`mailto:${profile.email}?subject=${encodeURIComponent("About " + p.title)}`} className="btn-ghost justify-center">
                Get in touch
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* السابق / التالي */}
      <nav className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        <Link href={`/projects/${prev.id}`} className="card group flex items-center gap-3 p-4 transition hover:border-brand/50">
          <ArrowLeft className="text-brand transition group-hover:-translate-x-1" />
          <div>
            <div className="text-[11px] text-muted">Previous</div>
            <div className="font-semibold">{prev.title}</div>
          </div>
        </Link>
        <Link href={`/projects/${next.id}`} className="card group flex items-center justify-end gap-3 p-4 text-right transition hover:border-brand/50">
          <div>
            <div className="text-[11px] text-muted">Next</div>
            <div className="font-semibold">{next.title}</div>
          </div>
          <ArrowRight className="text-brand transition group-hover:translate-x-1" />
        </Link>
      </nav>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold">More {p.category} projects</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => <ProjectCard key={r.id} p={r} sizes="(min-width:1024px) 280px, 95vw" />)}
          </div>
        </section>
      )}
    </main>
  );
}
