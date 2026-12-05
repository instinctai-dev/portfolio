import { techStack } from "@/data/site";
import TechIcon from "./TechIcon";

// شريط تقنيات بيتحرك لوحده من اليسار لليمين (ويقف لما تحط الماوس عليه)
export default function TechMarquee() {
  const row = (key: string) => (
    <ul key={key} className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={key === "b"}>
      {techStack.map(([id, name]) => (
        <li key={id + name} className="flex shrink-0 items-center gap-2 rounded-xl border border-line bg-panel/80 px-4 py-3 text-sm text-white/90">
          <TechIcon name={id} className="h-5 w-5" /> {name}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="container-x pb-6" aria-label="Tech stack">
      <div className="marquee overflow-hidden rounded-2xl border border-line bg-panel/40 py-3 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max">
          {row("a")}
          {row("b")}
        </div>
      </div>
    </section>
  );
}
