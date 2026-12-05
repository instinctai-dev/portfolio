"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ images, alt, ratio = 1.6 }: { images: string[]; alt: string; ratio?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(images.length - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.style.scrollSnapType = "none";
    track.current.style.scrollBehavior = "auto";
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const d = drag.current;
    const el = track.current;
    if (!d || !el) return;
    drag.current = null;
    el.style.scrollSnapType = "";
    el.style.scrollBehavior = "";
    go(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="card relative mx-auto overflow-hidden shadow-glow lg:mx-0" dir="ltr"
         style={{ width: `calc(105vh * ${ratio})`, maxWidth: "100%" }}>
      <div
        ref={track}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(index + 1); if (e.key === "ArrowLeft") go(index - 1); }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${alt} images`}
        data-carousel-track
        className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto bg-black ${many ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        {images.map((src, i) => (
          <div key={src} className="relative w-full shrink-0 snap-center overflow-hidden" style={{ aspectRatio: String(ratio) }}>
            <Image src={src} alt={`${alt} ${i + 1} of ${images.length}`} fill priority={i === 0} draggable={false}
                   sizes="(min-width:1024px) 760px, 100vw"
                   className="relative select-none object-contain" />
          </div>
        ))}
      </div>

      {many && (
        <>
          <button aria-label="Previous image" onClick={() => go(index - 1)} disabled={index === 0}
            className="absolute left-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-brand/40 bg-bg/80 text-brand backdrop-blur transition hover:bg-brand hover:text-bg disabled:opacity-30">
            <ChevronLeft />
          </button>
          <button aria-label="Next image" onClick={() => go(index + 1)} disabled={index === images.length - 1}
            className="absolute right-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-brand/40 bg-bg/80 text-brand backdrop-blur transition hover:bg-brand hover:text-bg disabled:opacity-30">
            <ChevronRight />
          </button>
          <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2">
            {images.map((_, i) => (
              <button key={i} aria-label={`Go to image ${i + 1}`} onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-white/50 hover:bg-white/80"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
