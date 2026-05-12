# Design — animated-bg

## Layering

```
components/background/WeatherBackdrop.tsx   server, picks theme + composes
components/background/Backdrop.module.css   keyframes + per-kind gradients
lib/weather/derive.ts                       pure: currentKind(daily, hourly, now) → { kind, isNight }
app/page.tsx                                renders <WeatherBackdrop /> conditionally
```

## Key decisions

### 1. CSS-only, zero JS

Keyframes drive everything. No `requestAnimationFrame`, no canvas. This:

- Adds 0 KB to the JS bundle (NFR-PERF-03)
- Pauses correctly with `prefers-reduced-motion`
- SSR-renders the first paint identically to the eventual client paint (no
  layout shift, no flash)

### 2. `kind` derivation is pure

```ts
function currentKind(daily, hourly, nowMs) {
  // returns { kind: WeatherKind, isNight: boolean }
}
```

`isNight` compares `nowMs` to today's sunrise / sunset. `kind` is the hourly
weather-code at the nearest hour (falls back to daily). This keeps the
backdrop in sync with the visible forecast without any client logic.

### 3. Color palette respects DESIGN.md

Each theme picks gradient stops from CSS custom properties already defined
in `app/globals.css` (e.g. `--canvas`, `--surface-2`) so dark mode is
automatic. Only the *accent* per kind is hard-coded (sun warm, rain blue).

### 4. Performance budget

- Up to 3 absolutely positioned SVG layers per theme
- Animations use `transform` + `opacity` only (compositor-friendly)
- `will-change: transform` is set on animated layers

### 5. Accessibility

- Backdrop is `aria-hidden`
- `@media (prefers-reduced-motion: reduce)` short-circuits all keyframes and
  leaves the static gradient
- Foreground contrast on the page remains AA (verified via DESIGN.md tokens
  for `text-ink` on `bg-canvas`)

## Trade-offs

- **CSS vs canvas particle systems** — canvas is prettier but adds JS and
  hurts SSR. CSS wins for a workshop demo
- **Per-kind SVG drawings vs gradient-only** — chose lightweight SVG (1-2
  shapes) for character; gradient-only feels generic
- **Derive `kind` from hourly vs daily** — chose hourly because it tracks
  changes through the day; falls back to daily when hourly is unavailable

## Risks

- Keyframe spam can drain battery on low-end devices. Mitigation: keep frame
  rate low (5-15s cycles) and limit to 3 simultaneous layers
- If sunrise/sunset bands shift drastically (high latitudes), `isNight` may
  feel off. Mitigation: treat 18:00-06:00 local as fallback dark window
