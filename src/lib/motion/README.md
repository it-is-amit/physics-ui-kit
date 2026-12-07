# Motion helpers

Kinetix uses time-based springs rather than fixed-duration animation. Every kit component accepts a named spring preset or a custom `{ stiffness, damping, mass }` object. `restDelta` and `restSpeed` are intentionally small so an interrupted animation settles cleanly instead of micro-jittering.

- `springs.ts` resolves the shared presets and calculates damping ratio/settle estimates.
- `rubberband.ts` contains the iOS-style resistance formula for drag limits.
- `velocity.ts` keeps pointer velocity, rotation lag, and squash/stretch continuous across release.

The kit only writes transform and opacity during interactive motion. Reduced motion bypasses spring transforms but keeps the same control and semantic behavior.
