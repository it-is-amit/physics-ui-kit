# Kinetix UI

> Motion that earns its place.

Kinetix UI is an open-source, copy-paste-friendly set of six React components built around interruptible springs, useful gestures, and accessible fallbacks. It is also a static documentation site with live demos and an inbox example.

**Live demo:** [ADD LIVE URL]

![Kinetix UI hero](./public/hero-placeholder.svg)

> **Media placeholder:** [ADD GIF] — record the final hero and inbox interactions after deployment.

## Components

- **PressButton** — physical key depth, pointer tilt, optional magnetic pull, async states, and hold-to-confirm.
- **DropToast / Toaster** — success, error, info, promise, update-by-id, actions, pause-on-hover, swipe dismissal, progress, and live-region semantics.
- **BouncyModal** — Radix dialog with weighted entrances, continuous exits, drag-down dismissal, and a `dismissible={false}` nope wobble.
- **SnapSheet** — mobile bottom sheet or right drawer with percentage/pixel snap points, velocity-aware settling, rubber-band limits, and scroll-aware handle dragging.
- **SwipeRow** — archive/delete actions, rubber-band reveal, velocity snap, commit threshold, keyboard Delete/menu alternatives, and live announcements.
- **TagInput** — controlled or uncontrolled tags with Enter/comma/paste parsing, validation, duplicate/max handling, suggestions, keyboard removal, and spring reorder.

The public registry and component documentation live at `/docs`. The complete product-style composition is at `/examples/inbox`; `/playground` exposes shared spring controls.

## Quick start

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint       # flat ESLint config
npm run typecheck  # strict TypeScript
npm test           # Vitest + React Testing Library
npm run build      # static Next.js export
npm start          # serve the generated out/ folder
npm run format     # Prettier
```

## Motion model

Kinetix deliberately uses Motion springs rather than fixed-duration physical motion. Every primary component accepts a named preset or a custom `{ stiffness, damping, mass }` object. Rest thresholds are set to `restDelta: 0.001` and `restSpeed: 0.001` so interrupted gestures stop cleanly under the shared sub-800ms feel target.

| Preset | Stiffness | Damping | Mass | Approx. damping ratio |
| --- | ---: | ---: | ---: | ---: |
| `snappy` | 500 | 34 | 1 | 0.76 |
| `natural` | 220 | 24 | 1 | 0.81 |
| `playful` | 260 | 18 | 1 | 0.56 |
| `bouncy` | 300 | 16 | 1 | 0.46 |
| `heavy` | 140 | 20 | 2 | 0.60 |
| `floaty` | 90 | 11 | 1 | 0.58 |

Shared helpers are in `src/lib/motion/`:

- `springs.ts` resolves presets, custom springs, damping ratios, and settle estimates.
- `rubberband.ts` exports the iOS-style formula `rubberband(distance, dimension, constant = 0.55)`.
- `velocity.ts` derives pointer velocity, rotation lag, and squash/stretch values.

The components preserve the current Motion value when gestures are released or interrupted, add anticipation/follow-through where it communicates intent, and fall back to fade-only behavior when reduced motion is enabled. The code never uses Matter, `Matter.Mouse`, `MouseConstraint`, GSAP, Three.js, Lenis, a backend, or a large UI kit.

## Project structure

```text
scripts/serve.mjs       Dependency-free static preview server
src/
  app/                  App Router pages, docs, inbox example, metadata
  components/kit/       Six copy-paste-friendly primitives
  components/site/     Dark-first docs shell, demos, controls, Shiki copy UI
  lib/motion/           Springs, rubber-band, velocity helpers and tests
  registry/             Component metadata, props, accessibility, checklists
docs/DECISIONS.md       Architecture and visual decisions
```

## Accessibility and manual feel checks

Native controls, visible focus, Radix dialog semantics, keyboard alternatives, live announcements, normal touch scrolling, and reduced-motion fallbacks are part of the component APIs—not a later polish layer.

Each component page includes a manual checklist for:

- interrupting an entrance or settle;
- slow and fast flicks;
- dragging past a limit;
- keyboard-only operation;
- reduced-motion behavior.

Draggable surfaces use `touch-action: none` only on the active gesture surface. The page is never scroll-jacked, and sheet content remains a normal scroll container.

## Design system

The site is dark-first with a `#0B0B0C` base, a refined light theme, `#FF4B1F` accent, hairline borders, restrained depth, subtle grid/glow/grain, and 20–24px cards. Headlines use self-hosted `Instrument Serif`, UI copy uses self-hosted `Geist`, and labels/code use self-hosted `Geist Mono` through Fontsource CSS imports. Pronounced depth is reserved for `PressButton`; the rest of the site uses quiet surfaces and borders.

No usage counts, testimonials, logos, benchmarks, or Lighthouse numbers are invented. Replace `[ADD LIVE URL]` and `[ADD GIF]` with real assets when they exist.

## Performance

The build is a static export. Motion is limited to transforms and opacity for interactive elements, images are unoptimized because the showcase uses local/vector art, and no runtime service is required. Real Lighthouse audits still need to be run against a deployed or preview origin before publishing a performance claim.

## Contributing

1. Keep components typed, focused, and copy-paste friendly.
2. Add a meaningful behavior test for new interaction logic.
3. Add or update the manual feel checklist and accessibility notes.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
5. Update `docs/DECISIONS.md` when a choice changes the architecture.

## Deployment

`next.config.ts` sets `output: "export"`, so `out/` can be deployed to Vercel Hobby, Cloudflare Pages, Netlify, or GitHub Pages. No environment variables, API keys, database, backend, or paid service are required.

If deploying under a GitHub Pages subpath, set `basePath` and `assetPrefix` in `next.config.ts` and document that change first.

## License

MIT © Amit Verma. Made in Kota, India.

GitHub: <https://github.com/it-is-amit>
