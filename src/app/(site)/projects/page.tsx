import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "All Projects — Mohamed Nitro" };

export default function ProjectsPage() {
  return (
    <main className="container-x py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-brand">
        <ArrowLeft size={14} /> Back to home
      </Link>
      <h1 className="mt-4 text-3xl font-bold md:text-4xl">
        All <span className="text-brand">Projects</span>
      </h1>
      <p className="mt-2 text-sm text-muted">{projects.length} real projects: live sites, bots and apps in development.</p>
      <ProjectsGrid />
    </main>
  );
}
