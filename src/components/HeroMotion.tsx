"use client";
import { useEffect } from "react";

// Drives the hero orbit, badge and glow: slow drift, a ~2s eased burst now and then, back to slow.
// Each part has its own, slightly irregular schedule so the motion never feels like a loop.
type Part = { base: number; boost: number; every: number; len: number; next: number; end: number; value: number };
const mk = (base: number, boost: number, every: number, first: number): Part =>
  ({ base, boost, every, len: 2.2, next: first, end: 0, value: 0 });

export default function HeroMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-hero-visual]");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const orbit = mk(7.5, 6, 9, 3.5);   // deg/s
    const badge = mk(16, 5, 11.5, 6);   // deg/s
    const glow = mk(0.45, 4, 13.5, 8);  // phase rad/s
    const parts = [orbit, badge, glow];
    let t = 0, last = 0, raf = 0, visible = true, gp = 0;

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(root);

    const speed = (p: Part) => {
      if (t >= p.next) {
        p.end = t + p.len * (0.85 + Math.random() * 0.3);
        p.next = t + p.every * (0.8 + Math.random() * 0.45);
      }
      let m = 1;
      if (t < p.end) {
        const u = 1 - (p.end - t) / p.len; // 0..1 across the burst
        const s = Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
        m = 1 + (p.boost - 1) * s * s;   // eased in and out, no snap
      }
      return p.base * m;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.2, (now - (last || now)) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      t += dt;
      orbit.value = (orbit.value + speed(orbit) * dt) % 360;
      badge.value = (badge.value + speed(badge) * dt) % 360;
      gp += speed(glow) * dt;
      root.style.setProperty("--oa", orbit.value.toFixed(2) + "deg");
      root.style.setProperty("--ba", badge.value.toFixed(2) + "deg");
      root.style.setProperty("--gx", (Math.sin(gp) * 7).toFixed(2) + "%");
      root.style.setProperty("--gy", (Math.cos(gp * 0.8) * 6).toFixed(2) + "%");
      root.style.setProperty("--gs", (1.06 + Math.sin(gp * 0.6) * 0.09).toFixed(3));
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return null;
}
