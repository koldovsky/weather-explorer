# Recording — animated-bg

Date: 2026-05-12
Branch: `2026-05-12-add-animated-bg`
Spec: `openspec/specs/animated-bg/spec.md`

## SSR `data-kind` attribute

Active location at 23:42 local (night) for Kyiv (weather cloudy):

```bash
$ curl -s "http://localhost:3000/?lat=50.45466&lon=30.5238&name=Kyiv" \
  | grep -oE 'data-kind="[^"]+"|data-night="[^"]+"'
data-kind="cloudy"
data-night="true"
```

Empty hero state:

```bash
$ curl -s "http://localhost:3000/" \
  | grep -oE 'data-kind="[^"]+"|data-night="[^"]+"'
data-kind="partly-cloudy"
data-night="true"
```

Evidence:

- FR-ANIM-01 — backdrop derives kind + night state at SSR (data attributes present)
- FR-ANIM-04 — empty state still renders a "partly-cloudy" default
- A11y — `aria-hidden="true"` is on the root `<div>` (see `WeatherBackdrop.tsx`)

## Vitest results

```
Test Files  2 passed (2)
     Tests  10 passed (10)
```

`lib/weather/derive.test.ts` covers:

- hourly kind nearest current time + daytime
- pre-sunrise → isNight=true
- post-sunset → isNight=true
- empty hourly → fallback to daily code
- missing sunrise/sunset → 18:00-06:00 fallback window

## Reduced motion

CSS gate present in `components/background/Backdrop.module.css`:

```css
@media (prefers-reduced-motion: reduce) {
  .layer, .sun, .cloud, .rain, .snow, .fogBand, .flash, .stars {
    animation: none !important;
  }
}
```

## Verification gates

| Gate                          | Result      |
| ----------------------------- | ----------- |
| `npm run lint`                | green       |
| `npx tsc --noEmit`            | green       |
| `npm test`                    | 10/10 (incl. derive 5) |
| `npm run build`               | green       |
| `openspec validate --strict`  | green       |
