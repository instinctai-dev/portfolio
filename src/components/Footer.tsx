import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { profile } from "@/data/site";

const cols = [
  ["Quick Links", ["Home", "About", "Projects", "Services", "Contact"]],
  ["Services", ["Websites & Web Apps", "Telegram Bots", "Automation", "Mobile & PWA"]],
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold">
            <span className="font-mono text-brand">&lt;/&gt;</span> {profile.name}
          </div>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
            Developer from Cairo building Arabic-first websites, bots and apps.
          </p>
          <div className="mt-4 flex gap-4 text-white/80">
            <a href={profile.github} aria-label="GitHub" className="hover:text-brand"><FaGithub /></a>
          </div>
        </div>

        {cols.map(([h, items]) => (
          <div key={h}>
            <h4 className="text-sm font-semibold">{h}</h4>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              {items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-sm font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2 text-xs text-muted">
            <li className="flex items-center gap-2"><Mail size={13} className="text-brand" /> {profile.email}</li>
            <li className="flex items-center gap-2"><Phone size={13} className="text-brand" /> {profile.phone}</li>
            <li className="flex items-center gap-2"><MapPin size={13} className="text-brand" /> {profile.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-[11px] text-muted">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
