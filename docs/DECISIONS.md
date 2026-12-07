# Decisions

Short ADR-style notes for Kinetix UI.

## 2026-12-07 — Keep the first release static

The kit uses the Next.js App Router with static export enabled. There is no API, database, or runtime service to keep the project free to deploy on Vercel Hobby or a static host.

## 2026-12-07 — TypeScript 5.9 instead of 7

The npm stable check found TypeScript 7.0.2, but `eslint-config-next@16.5.0` currently requires TypeScript below 6.1. TypeScript 5.9.3 is the newest compatible 5.x release, so it keeps strict checking and the toolchain installable.

## 2026-12-07 — Motion and Matter have different jobs

Motion is a good fit for one-object springs and gestures. Matter is reserved for rigid-body scenes where collisions matter. Keeping those responsibilities separate makes components easier to copy and keeps the physics layer small.

## 2026-12-07 — System font fallbacks are intentional for the static build

The visual tokens name Bricolage Grotesque, Inter, and JetBrains Mono first, with reliable system fallbacks. Remote Google font fetching is not required at build time, which keeps an offline/static build deterministic; self-hosted font files can be added later without changing the component API.

## 2026-12-07 — Own pointer drag, not Matter.Mouse

Matter.Mouse and MouseConstraint can capture touch scrolling. Kinetix uses pointer events and a constraint only on draggable objects, leaving the rest of the page scrollable.

## 2026-12-07 — Transform-only rendering

The simulation owns positions while the DOM owns pixels. Frame updates write `translate3d` and `rotate`, never layout properties, to keep interaction work cheap.

## 2026-12-07 — Reduced motion is a first-class mode

Every interactive component has a non-physics fallback. The site toggle persists separately from the operating-system preference and emits a small event so mounted demos can react without a global state package.

## 2026-12-07 — No live URL was invented

A deployment URL was not supplied, so metadata and sitemap URLs use the known GitHub repository as a truthful fallback. Replace them with the real deployed origin when one exists.

## 2026-12-07 — Body count is capped

Physics stages are capped at 40 registered bodies. This is a simple guardrail for mid-range phones and makes the performance budget explicit.
