import Image from "next/image";
import TechIcon from "./TechIcon";
import HeroMotion from "./HeroMotion";
import { profile } from "@/data/site";

const orbit = ["next", "react", "ts", "node", "python", "flutter", "telegram", "supabase"];
const RING = "BUILDING IN CAIRO • MOHAMED NITRO • ";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" data-hero-visual>
      <HeroMotion />
      {/* drifting glow */}
      <div className="hero-glow absolute inset-[12%] rounded-full bg-brand/25 blur-3xl" />

      {/* orbit ring */}
      <div className="absolute inset-[2%] rounded-full border border-dashed border-brand/25" />
      <div className="orbit-spin absolute inset-[2%]">
        {orbit.map((id, i) => {
          const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={id}
              className="absolute"
              style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, transform: "translate(-50%,-50%)" }}
            >
              <span className="orbit-counter grid h-9 w-9 place-items-center rounded-xl border border-line bg-panel/90 shadow-glow backdrop-blur sm:h-10 sm:w-10">
                <TechIcon name={id} className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
              </span>
            </span>
          );
        })}
      </div>

      {/* photo card */}
      <div className="absolute left-1/2 top-1/2 aspect-[3/4] w-[60%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-brand/40 bg-panel shadow-[0_0_0_1px_rgba(46,230,200,.15),0_20px_60px_-12px_rgba(46,230,200,.45)]">
        <Image src="/me.webp" alt={profile.name} fill priority sizes="(min-width:768px) 270px, 58vw"
               className="object-cover object-top" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg/70 to-transparent" />
      </div>

      {/* rotating text badge */}
      <div className="absolute -bottom-1 left-[2%] z-10 grid h-24 w-24 place-items-center rounded-full border border-brand/40 bg-panel/90 shadow-glow backdrop-blur sm:h-28 sm:w-28">
        <svg viewBox="0 0 100 100" className="badge-spin absolute inset-0 h-full w-full" aria-hidden="true">
          <defs><path id="ringPath" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
          <text fontSize="9.2" fontWeight="700" letterSpacing="1.6" fill="#2ee6c8">
            <textPath href="#ringPath" textLength="226">{RING}</textPath>
          </text>
        </svg>
        <span className="font-mono text-lg font-bold text-brand">&lt;/&gt;</span>
      </div>

      {/* status chip */}
      <div className="floaty card absolute -bottom-2 right-0 z-10 max-w-[9.5rem] rounded-xl border-brand/40 px-3 py-2 text-[11px] leading-snug text-white/90 shadow-glow sm:text-xs">
        <span className="mr-1 text-brand">•</span>Building real things, shipping them live
      </div>
    </div>
  );
}
