"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import { profile } from "@/data/site";

const links = [
  ["Home", "/#home"], ["About", "/#about"], ["Projects", "/projects"],
  ["Services", "/#services"], ["Contact", "/#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isActive = (h: string) => (h === "/projects" ? path.startsWith("/projects") : h === "/#home" && path === "/");
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-bg/70 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="font-mono text-brand">&lt;/&gt;</span> {profile.name}
        </a>

        <nav className="hidden items-center gap-7 text-sm text-white/80 md:flex">
          {links.map(([l, h]) => (
            <a key={l} href={h} className={`transition hover:text-brand ${isActive(h) ? "text-brand" : ""}`}>{l}</a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`mailto:${profile.email}`} className="hidden items-center gap-2 rounded-xl border border-brand/40 px-4 py-2 text-sm font-semibold transition hover:bg-brand/10 sm:inline-flex">
            Email me <Mail size={14} />
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-bg/95 md:hidden">
          <div className="container-x flex flex-col py-3">
            {links.map(([l, h]) => (
              <a key={l} href={h} onClick={() => setOpen(false)} className="py-3 text-white/80">{l}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
