# Proposal: forecast capability

## Problem

The shell + city-search capability lets the user pick a location, but nothing
useful renders after selection. The forecast capability is the core product
value: 7 days of daily cards plus a 48-hour hourly chart for the active location.

## Solution

Server Component reads `searchParams` (`lat`, `lon`, `name`) and, when present,
fetches the Open-Meteo forecast API. Pass typed daily + hourly data into:

- `<ForecastGrid />` — 7 day cards (hi/lo, weather icon, precipitation %,
  wind)
- `<HourlyChart />` — client component using Recharts, displays temperature
  line for the next 48 h

`lib/weather/forecast.ts` is the typed Open-Meteo client + Zod schemas, kept
pure (`TC-PURE-01`). All fetching happens server-side to keep client JS small
(`NFR-PERF-03`).

## Out of scope

- Comfort score badge (next capability)
- Map (separate capability)
- Animated background (separate capability)
- Caching beyond Next.js default `fetch` cache

## References

- PRD: FR-FORECAST-01..05, NFR-PERF-01..03, TC-DATA-01
- Open-Meteo Forecast: https://open-meteo.com/en/docs
- Spec: `specs/forecast/spec.md`
