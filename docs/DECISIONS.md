# Decisions

Short ADR-style notes for Kinetix UI.

## 2026-12-07 — Revision 1 replaces the toy physics layer

The first draft's Matter-based scenes and components were removed rather than extended. Kinetix's primary interactions are controls, notifications, dialogs, sheets, list actions, and form tags; each benefits from a focused spring/gesture model instead of a shared rigid-body world. `matter-js` and `@types/matter-js` are no longer dependencies.

## 2026-12-07 — Motion owns springs; helpers own the math

Motion handles spring transitions, presence, and drag interruption. `src/lib/motion/springs.ts`, `rubberband.ts`, and `velocity.ts` keep preset resolution, iOS-style drag resistance, release velocity, rotation lag, and squash/stretch testable without a browser. Fixed-duration physical motion is not part of the component API.

## 2026-12-07 — Shared spring vocabulary

The public presets are `snappy {500,34,1}`, `natural {220,24,1}`, `playful {260,18,1}`, `bouncy {300,16,1}`, `heavy {140,20,2}`, and `floaty {90,11,1}`. Every preset uses `restDelta` and `restSpeed` of `0.001`. Damping ratios are documented approximately as `0.76, 0.81, 0.56, 0.46, 0.60, 0.58`.

## 2026-12-07 — Radix controls the semantics, Motion controls the feel

`BouncyModal` and `SnapSheet` use controlled Radix Dialog coordination and `forceMount` so a close request can animate before unmounting. Radix supplies focus management, Escape, outside interaction, and dialog semantics; Motion supplies transforms, opacity, drag, and spring settling.

## 2026-12-07 — Own gesture capture only where the gesture lives

No `Matter.Mouse`, `MouseConstraint`, scroll hijacking, or backend is used. Pointer gestures are attached to the active button, toast, row, sheet handle, or tag. Normal page and content scrolling remain available. Rubber-band limits are calculated with the iOS formula `(d * c * D) / (D + c * d)`.

## 2026-12-07 — Accessibility is a component feature

Every primary component has a typed API, JSDoc, keyboard path, ARIA semantics, reduced-motion branch, and a manual feel checklist in the registry. Drag-only interactions also expose buttons, Delete/menu alternatives, live announcements, or native form controls.

## 2026-12-07 — Dark-first, restrained visual language

The site defaults to `#0B0B0C` with `#FF4B1F` as the accent and has a refined light theme. `Instrument Serif`, `Geist`, and `Geist Mono` are self-hosted through Fontsource CSS imports so the static build has no Google Fonts network dependency. Hairline borders, modest surface shadows, grid/glow/grain textures, and 20–24px cards provide depth; PressButton is the only component with pronounced physical depth.

## 2026-12-07 — Keep the first release static and truthful

Next static export remains enabled. There is no API, database, runtime service, fake social proof, fabricated benchmark, or invented Lighthouse score. A live URL and GIF remain explicitly labelled placeholders until real assets exist. Real Lighthouse audits belong in the final release report after a preview/deployment is available.

## 2026-12-07 — TypeScript 5.9 stays with the current Next toolchain

The npm stable check found TypeScript 7.0.2, but `eslint-config-next@16.5.0` currently requires TypeScript below 6.1. TypeScript 5.9.3 is the compatible strict version for this checkout.
