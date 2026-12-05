import TechMarquee from "@/components/TechMarquee";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Cta from "@/components/Cta";
import OldDesigns from "@/components/OldDesigns";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <TechMarquee />
        <StatsBar />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Cta />
        <OldDesigns />
      </main>
    </>
  );
}
