# Kinetix UI

> UI that has weight.

Kinetix UI is an open-source set of copy-paste friendly React components that fall, bounce, and settle like real objects. It is also a small docs site and playground for seeing the pieces in motion.

**Live demo:** [ADD LIVE URL]

![Kinetix UI hero](./public/hero-placeholder.svg)

> **Media placeholder:** [ADD GIF] — record the hero playground and component pages when a final visual pass is complete.

## What is here

- **Elastic Button** — a pressable button with a spring release and optional magnetic pull.
- **Gravity Toast** — notifications that fall and stack with Matter.js.
- **Draggable Card Stack** — fling, keep, dismiss, undo, or use arrow keys.
- **Falling Tags** — draggable pills that tumble into a bounded stage.
- **Bouncy Modal** — a Radix dialog with a weighted entrance and pull-down dismiss.
- A static, mobile-first docs and showcase website at `/docs`.
- A shared physics hook with fixed timesteps, transform-only DOM sync, sleeping, visibility pausing, and reduced-motion fallbacks.

## Quick start

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint       # ESLint flat config
npm run typecheck  # strict TypeScript
npm test           # Vitest + React Testing Library
npm run build      # static Next.js export
npm start          # serve a production build locally
npm run format     # Prettier
```

## How the physics layer works

```text
pointer / props
      |
      v
Matter engine ---- fixed 1/60 s steps ----> body position + angle
      |                                                |
      +-------------------- no layout reads ----------+
                                                       v
                                      DOM transform: translate3d + rotate
```

Matter is used where bodies need to collide. Motion is used for single-object springs and gestures. Pointer drag is implemented locally instead of using `Matter.Mouse`, so touching empty space still scrolls the page.

## Project structure

```text
scripts/serve.mjs      Tiny dependency-free static preview server
src/
  app/                 App Router pages, metadata, sitemap, robots
  components/kit/      Copy-paste friendly component files
  components/site/     Docs website and demo UI
  lib/physics/         Config, fixed-step world, DOM sync, pointer drag
  registry/            Component metadata used by the docs pages
  tests/               Vitest setup and focused behavior tests
docs/DECISIONS.md      ADR-style project decisions
```

## Accessibility

Kinetix components use native controls, visible focus rings, labelled landmarks, keyboard alternatives for drag interactions, Radix Dialog semantics, and live regions for notifications. `prefers-reduced-motion` is respected, and the footer includes a persistent **Reduce motion** switch for the site.

Physics stages are decorative regions with real text inside them. Draggable elements use `touch-action: none` only on the object being dragged; the page itself is never scroll-jacked.

## Performance notes

Physics is dynamically imported by the stage hook when a stage first enters the viewport. Each stage owns one Matter engine and one animation frame loop. Body counts are capped at 40, walls are rebuilt from `ResizeObserver`, and frame updates write only compositor-friendly transforms.

Lighthouse and 4x CPU-throttled interaction measurements are intentionally not claimed in this repository yet. Record the real scores for `/` and one `/docs/[slug]` page before publishing a final performance report.

## Roadmap

Phase 2 components are not included in the first five-component release yet:

- PendulumSign
- ElasticSlider
- JellyTabs
- StickyNoteBoard
- ConfettiBurst
- RubberBandList

## Contributing

1. Create a branch from `main`.
2. Keep components typed, focused, and copy-paste friendly.
3. Add a meaningful behavior test for new interaction logic.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
5. Update `docs/DECISIONS.md` when a choice affects the architecture.

Please do not add fake usage counts, testimonials, benchmarks, client logos, or performance numbers. Use a clearly labelled placeholder when an asset or measurement is still missing.

## GitHub polish

Suggested repository description:

> Physics-based React components: toasts that fall, cards you fling, buttons with weight. Next.js, TypeScript, Tailwind, Motion, Matter.js.

Suggested topics: `react`, `nextjs`, `typescript`, `tailwindcss`, `framer-motion`, `matter-js`, `ui-components`, `animation`, `physics`.

## Deployment

The project uses `output: "export"` in `next.config.ts`, so the `out` folder can be deployed to Vercel Hobby, Cloudflare Pages, Netlify, or GitHub Pages. No environment variables, API keys, backend, database, or paid service are required.

If deploying under a GitHub Pages subpath, set `basePath` and `assetPrefix` in `next.config.ts` to that repository path and document the change before deploying.

## License

MIT © Amit Verma. Made in Kota, India.

GitHub: <https://github.com/it-is-amit>
