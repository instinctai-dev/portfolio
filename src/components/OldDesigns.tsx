import fs from "node:fs";
import path from "node:path";
import Reveal from "./Reveal";

export default function OldDesigns() {
  const dir = path.join(process.cwd(), "public", "old");
  const files = fs.readdirSync(dir).filter((f) => /\.(webp|jpe?g|png)$/i.test(f)).sort();
  return (
    <section id="old-designs" className="border-t border-line pb-8 pt-12 md:py-14">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Archive · {files.length} designs</span>
          <h2 className="h2">Older Designs</h2>
          <p className="mt-1 text-sm text-muted">Projects from my previous portfolio. Scroll sideways.</p>
        </Reveal>
      </div>
      <div data-old-scroller className="no-scrollbar mt-6 grid auto-cols-max grid-flow-col grid-rows-2 gap-3 overflow-x-auto px-5 md:mt-8 md:flex md:gap-4 md:px-8 md:pb-4">
        {files.map((f) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f} src={`/old/${f}`} alt="" loading="lazy" decoding="async" draggable={false}
               className="h-32 w-auto shrink-0 rounded-lg sm:h-40 md:h-72 md:rounded-xl border border-line bg-panel object-cover transition duration-300 hover:-translate-y-1 hover:border-brand/50 md:h-72" />
        ))}
      </div>
    </section>
  );
}
