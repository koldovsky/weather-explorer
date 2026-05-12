# Proposal: shell + city-search

## Problem

The repository currently boots into the create-next-app starter page (Vercel
logo + "edit page.tsx" copy). To unblock every subsequent capability, we need:

1. A real page shell wired to DESIGN.md tokens (typography, surfaces, theme)
2. A working city search that calls Open-Meteo geocoding and lets the user
   pick a location

Without (1) downstream capabilities each invent their own header / layout.
Without (2) every capability needs synthetic location data to develop against.

## Solution

Ship **two specs in one change** because they are tightly co-evolved:

- `shell` capability — global layout, fonts, theme tokens, header, footer,
  empty state
- `city-search` capability — debounced free-form input that calls Open-Meteo
  geocoding (`https://geocoding-api.open-meteo.com/v1/search`), shows
  suggestions, sets location into URL state (`?lat=&lon=&name=`)

The forecast / map / comfort capabilities will plug into this surface in
follow-up changes.

## Out of scope

- Forecast cards, hourly chart — `forecast` capability
- Map view — `map` capability
- Comfort score badge — `comfort-score` capability
- Animated background — `animated-bg` capability
- City compare — `weekend-compare` capability
- Auth / accounts / persistence — out of scope for the entire MVP

## References

- PRD: `FR-SHELL-01..03`, `FR-SEARCH-01..05`, `NFR-A11Y-01`, `NFR-PERF-01..03`,
  `BC-PRIVACY-01..03`, `BC-BRAND-01`
- ADR-0001 — DESIGN.md from getdesign.md (Linear)
- Open-Meteo geocoding API: https://open-meteo.com/en/docs/geocoding-api
