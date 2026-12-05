import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa6";
import { profile } from "@/data/site";
import Reveal from "./Reveal";

export default function Cta() {
  return (
    <section id="contact" className="container-x py-14">
      <Reveal>
        <div className="card glow-border shine relative overflow-hidden border-brand/30 p-8 md:p-12">
          <div className="absolute -right-10 top-0 h-full w-1/2 bg-brand/10 blur-3xl" />
          <div className="relative grid items-center gap-6 md:grid-cols-2">
            <div>
              <span className="text-sm text-brand">Let&apos;s Work Together</span>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                Let&apos;s Build <br /> Your Next <span className="text-brand">Big Idea</span>
              </h2>
              <p className="mt-3 max-w-sm text-sm text-white/70">
                Have a website, store or bot in mind? Send me an email or message me on WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary">Get in Touch <ArrowRight size={16} /></a>
                <a href={profile.github} className="btn-ghost">GitHub <FaGithub size={14} /></a>
                <a href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`} className="btn-ghost">WhatsApp <FaWhatsapp size={14} /></a>
              </div>
            </div>
            <div className="relative mx-auto hidden h-56 w-56 md:block">
              <Image src="/me.webp" alt="" fill sizes="224px" className="object-contain [mask-image:radial-gradient(closest-side,#000_70%,transparent)]" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
