import { Cloud, Cpu, LayoutTemplate, Monitor, Server, Smartphone, Workflow } from "lucide-react";
import { skillGroups } from "@/data/site";
import TechIcon from "./TechIcon";
import Reveal from "./Reveal";

const icons = { layout: LayoutTemplate, server: Server, monitor: Monitor, phone: Smartphone, workflow: Workflow, cloud: Cloud } as const;

export default function Skills() {
  return (
    <section id="skills" className="container-x border-t border-line py-14">
      <Reveal>
        <span className="eyebrow"><Cpu size={14} /> My Skills</span>
        <h2 className="h2">Tech Stack &amp; Tools</h2>
        <p className="mt-1 text-sm text-muted">What I use to build the projects below.</p>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const I = icons[g.icon];
          return (
            <Reveal key={g.title} delay={i * 0.05}>
              <div className="card h-full p-5 transition hover:border-brand/50">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                    <I size={18} />
                  </span>
                  <div>
                    <h3 className="font-semibold leading-tight">{g.title}</h3>
                    <p className="text-[11px] text-muted">{g.desc}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map(([id, name]) => (
                    <span key={id + name} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white/5 px-2.5 py-1.5 text-xs text-white/85">
                      <TechIcon name={id} className="h-4 w-4" /> {name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
