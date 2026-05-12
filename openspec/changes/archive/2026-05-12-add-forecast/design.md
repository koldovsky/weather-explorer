# Design — forecast

## Layering

```
app/page.tsx                                server, reads searchParams, fetches forecast
  └── components/forecast/ForecastGrid.tsx          server, 7 day cards
       └── components/forecast/DayCard.tsx          server, single day
  └── components/forecast/HourlyChart.tsx           client, Recharts line chart

lib/weather/forecast.ts                     pure typed client
lib/weather/schemas.ts                      adds DailyForecastSchema, HourlyForecastSchema, ForecastResponseSchema
lib/weather/icons.ts                        WMO weather code → SVG/emoji lookup (pure)
```

## Key decisions

### 1. Forecast fetch happens server-side

Open-Meteo is CORS-friendly, but server-side fetch keeps client bundle small,
makes for HTML-first SSR (better TTFB / LCP), and centralises caching via
Next's `fetch` cache (defaults 1h for our purposes). This matches NFR-PERF-01..03.

### 2. Daily + hourly in one request

Open-Meteo accepts `daily=` and `hourly=` parameters in the same call. One
network round-trip, two views.

### 3. Recharts in a client component

`HourlyChart.tsx` is `"use client"` and accepts pre-shaped data via props. It
does NOT call any API — keeps the chart pure UI. Recharts works with React 19
as of v2.x.

### 4. Weather codes → icons via a lookup table

Open-Meteo uses WMO weather codes (`0`, `61`, `73`, ...). `lib/weather/icons.ts`
maps each code to a label + emoji. No third-party icon set in MVP; emoji-only
keeps shipping fast and respects NFR-PERF-03.

### 5. Timezone handling

We request `timezone=auto` so Open-Meteo aligns hourly data to the location's
local clock. This avoids client-side `Date` math.

### 6. No client-side cache

Server is the only cache. If the user toggles between cities, Next's `fetch`
cache may serve a stale response within its window; that is acceptable for a
weekend planner where the data does not change second-to-second.

## Trade-offs

- **Client-side fetch vs server-side** — chose server for SSR + bundle size
- **Recharts vs ECharts vs Visx** — Recharts is the simplest declarative
  match; React 19 compatible; tree-shakable
- **Daily card layout: grid vs horizontal scroll** — chose grid (7 columns
  on desktop, 2-3 on mobile); horizontal scroll hurts a11y
- **Show only 24 h vs 48 h hourly** — 48 h matches "weekend planner" framing

## Risks

- Recharts may bloat the client bundle. Mitigation: dynamic-import the chart
  if the gzip payload exceeds NFR-PERF-03 budget
- Open-Meteo rate limits are generous, but a viral spike could starve. Out of
  scope for MVP; ADR if needed
