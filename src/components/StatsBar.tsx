import { Briefcase, FolderCheck, ShieldCheck, Users } from "lucide-react";
import { stats } from "@/data/site";
import Reveal from "./Reveal";

const icons = [Briefcase, FolderCheck, Users, ShieldCheck];

export default function StatsBar() {
  return (
    <section className="container-x pb-6">
      <Reveal>
        <div className="card shine grid grid-cols-2 gap-y-6 p-6 md:grid-cols-4 md:divide-x md:divide-line">
          {stats.map((s, idx) => {
            const I = icons[idx];
            return (
              <div key={s.label} className="flex items-center gap-4 md:px-6 md:first:pl-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                  <I size={20} />
                </span>
                <div>
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
