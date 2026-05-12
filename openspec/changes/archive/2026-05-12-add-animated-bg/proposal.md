# Proposal: animated-bg capability

## Problem

The hero feels static. A weather app should feel alive — gradients tied to
the active weather, subtle motion (drifting clouds, soft drizzle) that says
"this is the weather right now".

## Solution

Add `<WeatherBackdrop kind={...} isNight={...}>` — a CSS-driven decorative
layer behind the page. No JS rAF. No canvas. Pure CSS keyframes + a few
absolutely positioned SVG elements per "kind". Themes:

- **clear-day** — warm radial gradient + slow sunshine pulse
- **clear-night** — deep blue gradient + faint star field
- **partly-cloudy** — soft blue + drifting clouds
- **cloudy** — grayscale layered clouds
- **rain** — gray gradient + animated rain streaks
- **snow** — pale gradient + falling snow dots
- **thunder** — dark gradient + occasional flash keyframe
- **fog** — neutral gradient + soft horizontal haze

The backdrop respects `prefers-reduced-motion: reduce` — animations stop, only
the static gradient remains.

`<ForecastPanel />` derives `WeatherKind` + `isNight` from the *current hour*'s
weather code and passes them up to the layout via `cookies()` is overkill —
instead we wire it through `app/page.tsx` so the backdrop is part of the same
SSR render.

## Out of scope

- Live precipitation radar overlay
- Particle systems / canvas
- Audio (rain, wind, etc.)

## References

- PRD: FR-ANIM-01..04, NFR-A11Y-02 (reduced-motion), NFR-PERF-03 (no JS in
  backdrop)
