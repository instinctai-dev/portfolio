"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // ---- gentle auto motion: slow drift, brief bursts, direction changes; user input wins ----
  const pausedUntil = useRef(0);
  const pause = useCallback((ms = 4500) => { pausedUntil.current = performance.now() + ms; }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const SLOW = 28;     // px per second
    const FAST = 150;    // px per second during a burst
    const BURST_EVERY = 7.5, BURST_LEN = 1.6, TURN_EVERY = 17;
    let raf = 0, last = 0, visible = true;
    let pos = el.scrollLeft, v = 0, dir = 1, lastWritten = el.scrollLeft;
    let t = 0, nextBurst = 4, burstEnd = 0, nextTurn = TURN_EVERY, wasPaused = true;
    // phone: step card by card so every rest position has a card flush with the left gutter
    let anim: { from: number; to: number; start: number } | null = null;
    let nextStep = 2.8, pdir = 1, needSettle = false;
    const STEP_MS = 850;
    const stops = () => {
      const max = el.scrollWidth - el.clientWidth;
      const r0 = el.getBoundingClientRect().left;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      const xs = [...el.querySelectorAll<HTMLElement>("[data-card]")]
        .map((c) => Math.round(c.getBoundingClientRect().left - r0 + el.scrollLeft - pad))
        .filter((x) => x >= 0 && x <= max + 1);
      return xs.length ? xs : [0];
    };
    const nearest = (xs: number[], x: number) => xs.reduce((b, v, i) => (Math.abs(v - x) < Math.abs(xs[b] - x) ? i : b), 0);
    const startAnim = (to: number) => {
      el.style.scrollSnapType = "none";
      anim = { from: el.scrollLeft, to, start: performance.now() };
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.15 });
    io.observe(el);
    const input = () => pause();
    const evs = ["pointerdown", "touchstart", "wheel", "keydown", "touchmove"] as const;
    evs.forEach((n) => el.addEventListener(n, input, { passive: true }));

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.2, (now - (last || now)) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      const paused = now < pausedUntil.current;
      // someone else moved it (drag, fling, arrows): back off
      if (Math.abs(el.scrollLeft - lastWritten) > 2) pause();
      const phone = window.innerWidth < 768;
      if (paused) {
        wasPaused = true; pos = el.scrollLeft; lastWritten = el.scrollLeft; v = 0;
        if (anim) { anim = null; el.style.scrollSnapType = ""; }
        needSettle = true; return;
      }
      if (phone) {
        t += dt;
        if (anim) {
          const u = Math.min(1, (now - anim.start) / STEP_MS);
          const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; // ease in-out
          el.scrollLeft = anim.from + (anim.to - anim.from) * e;
          lastWritten = el.scrollLeft;
          if (u >= 1) { anim = null; el.style.scrollSnapType = ""; nextStep = t + 2.4 + Math.random() * 1.4; }
          return;
        }
        const xs = stops();
        const cur = nearest(xs, el.scrollLeft);
        if (needSettle) { // after the user let go: land on a card edge first
          needSettle = false; wasPaused = false;
          if (Math.abs(xs[cur] - el.scrollLeft) > 1) { startAnim(xs[cur]); return; }
        }
        if (t >= nextStep) {
          if (cur >= xs.length - 1) pdir = -1;
          if (cur <= 0) pdir = 1;
          startAnim(xs[Math.max(0, Math.min(xs.length - 1, cur + pdir))]);
        }
        return;
      }
      if (wasPaused) { wasPaused = false; pos = el.scrollLeft; v = 0; }

      t += dt;
      if (t >= nextBurst) { burstEnd = t + BURST_LEN; nextBurst = t + BURST_EVERY; }
      if (t >= nextTurn) { dir = -dir; nextTurn = t + TURN_EVERY; }
      const max = el.scrollWidth - el.clientWidth;
      if (pos >= max - 1 && dir > 0) dir = -1;
      if (pos <= 1 && dir < 0) dir = 1;

      const inBurst = t < burstEnd;
      const target = dir * (inBurst ? FAST : SLOW);
      v += (target - v) * Math.min(1, dt * (inBurst ? 3 : 1.5)); // eased, no jumps
      pos = Math.max(0, Math.min(max, pos + v * dt));
      el.scrollLeft = pos;
      lastWritten = el.scrollLeft;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      evs.forEach((n) => el.removeEventListener(n, input));
    };
  }, [pause]);

  // mouse drag-to-scroll (touch already scrolls natively)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    pause(6000);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    if (d.moved) { track.current.scrollLeft = d.left - dx; pause(6000); }
  };
  const onUp = () => { setTimeout(() => { drag.current = null; }, 0); };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); }
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    pause(6000);
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 300) + 20;
    el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  const Arrow = ({ dir }: { dir: 1 | -1 }) => {
    const disabled = dir === -1 ? atStart : atEnd;
    return (
      <button
        aria-label={dir === -1 ? "Previous projects" : "Next projects"}
        onClick={() => scrollBy(dir)}
        disabled={disabled}
        className="grid h-11 w-11 place-items-center rounded-full border border-brand/40 bg-panel text-brand transition hover:bg-brand hover:text-bg disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-panel disabled:hover:text-brand"
      >
        {dir === -1 ? <ChevronLeft /> : <ChevronRight />}
      </button>
    );
  };

  return (
    <section id="projects" className="container-x border-t border-line py-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Portfolio · {projects.length} projects</span>
          <h2 className="h2">Featured Projects</h2>
          <p className="mt-1 text-sm text-muted">Click any project to see the full details.</p>
        </div>
        <div className="flex items-center gap-2">
          <Arrow dir={-1} />
          <Arrow dir={1} />
        </div>
      </div>

      <div
        ref={track}
        onScroll={update}
        data-projects-track
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-pl-5 gap-5 overflow-x-auto px-5 pb-4 pr-[22vw] md:mx-0 md:snap-none md:px-0 md:pr-0"
      >
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            p={p}
            className="w-[78%] shrink-0 snap-start md:snap-align-none sm:w-[46%] lg:w-[calc((100%-60px)/4)]"
          />
        ))}
      </div>

      <div className="mt-4 text-center">
        <Link href="/projects" className="btn-ghost">View All Projects <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
