import { Code2, Layers, Monitor, Plug, Smartphone, Workflow } from "lucide-react";
import { services } from "@/data/site";
import Reveal from "./Reveal";

const icons = { code: Code2, monitor: Monitor, plug: Plug, workflow: Workflow, phone: Smartphone, layers: Layers } as const;

export default function Services() {
  return (
    <section id="services" className="container-x border-t border-line py-14">
      <Reveal>
        <h2 className="h2">Services I Provide</h2>
        <p className="mt-1 text-sm text-muted">What I can build for you.</p>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const I = icons[s.icon as keyof typeof icons];
          return (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="card shine h-full p-5 transition hover:-translate-y-1 hover:border-brand/50">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                  <I size={18} />
                </span>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
