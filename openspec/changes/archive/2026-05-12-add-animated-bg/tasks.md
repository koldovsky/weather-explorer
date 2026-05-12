# Tasks — animated-bg

- [x] Branch `2026-05-12-add-animated-bg`
- [x] Proposal + design.md + spec.md
- [x] Add `lib/weather/derive.ts` — pure `currentKind(daily, hourly, nowMs)`
- [x] Add unit tests for `derive.ts` (Vitest)
- [x] Create `components/background/WeatherBackdrop.tsx` (server)
- [x] Create `components/background/Backdrop.module.css` with keyframes + per-kind themes (clear-day, clear-night, partly-cloudy, cloudy, rain, snow, thunder, fog)
- [x] `prefers-reduced-motion` short-circuit in CSS
- [x] `app/page.tsx` renders `<WeatherBackdrop />` when location is active
- [x] Hero (no location) also renders a soft default backdrop
- [x] Lint, typecheck, tests, build green
- [x] Browser verify: SSR HTML has `data-kind` attribute + correct theme
- [x] `openspec validate --all --strict` green
- [x] Recording in `docs/qa/recordings/animated-bg.md`
- [x] Traceability rows for FR-ANIM-*
- [x] Baseline `openspec/specs/animated-bg/spec.md`; archive change folder
