# Mohamed Nitro - Portfolio

Personal portfolio built with Next.js, Tailwind CSS and Framer Motion.

- 19 projects, each with its own detail page and an image carousel
- 8 live sites shown as cards, with real screenshots of the running sites
- A separate "Older Designs" gallery at the bottom of the home page, in its own horizontal scroller
- Arabic text is set in El Messiri, self-hosted from `public/fonts` (no CDN)
- Hero with an orbit of tech icons, a rotating text badge and a drifting glow
- Featured Projects row that drifts on its own, with bursts and direction changes; drag, swipe or the arrows take over
- All motion stops under `prefers-reduced-motion`
- Installable PWA, install banner appears only after scrolling

## Run

    npm install
    npm run dev        # http://localhost:3000

## Build (static export)

`next.config.mjs` uses `output: "export"`, so a build writes a plain static site to `out/`:

    npm run build
    npx serve out      # or upload out/ to any static host

## Where things live

| What | Where |
| --- | --- |
| Profile, stats, skills, services | `src/data/site.ts` |
| Projects | `src/data/projects.ts` |
| Project card and carousel images | `public/projects/`, `public/live/` |
| Older designs (shown automatically) | `public/old/` |
| Fonts | `public/fonts/` |

Drop an image into `public/old/` and it appears in the Older Designs gallery on the next build.
