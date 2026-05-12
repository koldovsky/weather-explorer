# Proposal: weekend-compare capability

## Problem

When planning a weekend trip, users want to compare 2-3 candidate
destinations side-by-side, not toggle between forecasts.

## Solution

Add `/compare` route that reads a pipe-separated list of cities from the
URL (`?cities=lat,lon,name|lat,lon,name`), fetches up to three forecasts in
parallel, and renders a side-by-side grid of `<CompareColumn />` cards.

Each column shows: city name, weekend (Sat+Sun) average comfort score,
weekend min/max temperature, dominant weather kind, and an inline
verdict ("Київ — найкомфортніше для прогулянок").

Home page gets a "Порівняти кілька міст" CTA that pre-fills three popular
Ukrainian destinations (Київ, Львів, Одеса).

## Out of scope

- Custom city pickers on `/compare` (URL-only in MVP)
- Persistence of compare sets
- More than 3 columns

## References

- PRD: FR-COMPARE-01..04, NFR-PERF-01 (parallel fetches)
- Builds on: `forecast`, `comfort-score`, `shell`
