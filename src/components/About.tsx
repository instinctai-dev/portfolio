import Image from "next/image";
import { ArrowRight, Lightbulb, Zap, Hammer, User } from "lucide-react";
import { profile } from "@/data/site";
import Reveal from "./Reveal";

const chips = [
  [Lightbulb, "Problem Solver"], [Zap, "Fast Learner"], [Hammer, "Always Building"],
] as const;

export default function About() {
  return (
    <section id="about" className="container-x py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <span className="eyebrow"><User size={14} /> About Me</span>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Turning Complex Problems <br /> Into <span className="text-brand">Elegant Solutions</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
            I&apos;m {profile.name}, a developer based in Cairo. I build Arabic-first websites and stores, Telegram bots, and an AI coding agent, and I run my own streetwear brand, FU LUNG. I like shipping things people can actually open and use.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {chips.map(([I, t]) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2 text-xs text-white/80">
                <I size={14} className="text-brand" /> {t}
              </span>
            ))}
          </div>
          <a href="#contact" className="btn-ghost mt-8">Learn More About Me <ArrowRight size={16} /></a>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 -rotate-6 rounded-3xl border border-brand/30 bg-brand/5" />
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-3xl border border-brand/50 bg-[#05161a] shadow-glow">
            <Image src="/me.webp" alt={profile.name} fill sizes="380px" className="object-cover object-top" />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-bg/95 to-transparent p-5 text-right">
              <div className="font-serif text-xl italic text-brand">{profile.name}</div>
              <div className="text-xs text-white/70">{profile.role}</div>
            </div>
            <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg border border-brand/40 bg-bg/60 font-mono text-xs text-brand">&lt;/&gt;</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
