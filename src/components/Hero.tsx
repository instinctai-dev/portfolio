import { ArrowRight, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { profile } from "@/data/site";
import Reveal from "./Reveal";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="container-x grid items-center gap-8 pb-10 pt-12 md:grid-cols-2 md:pt-16">
        <Reveal immediate>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" /> Developer from Cairo
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] md:text-5xl lg:text-[56px]">
            Building Websites,{" "}
            <span className="text-brand">Bots</span> &amp; Apps
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
            I&apos;m Mohamed, a developer in Cairo. I build Arabic-first websites, a streetwear store,
            Telegram bots and an <span className="text-brand">AI coding agent</span>, and I ship them as real, working products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">View My Projects <ArrowRight size={16} /></a>
            <a href="#contact" className="btn-ghost"><Mail size={16} /> Get in Touch</a>
          </div>
        </Reveal>

        <HeroVisual />
      </div>

      {/* social rail */}
      <div className="absolute right-4 top-1/3 hidden flex-col gap-4 rounded-2xl border border-line bg-panel/80 p-3 text-lg text-white/85 backdrop-blur xl:flex">
        <a href={profile.github} aria-label="GitHub" className="hover:text-brand"><FaGithub /></a>
      </div>
    </section>
  );
}
