# Proposal: map capability

## Problem

The active location is visible only as text in the forecast header. Users want
a spatial check ("is this the right Київ?") and a secondary input channel
(click on the map to pick somewhere nearby).

## Solution

Embed an OSM-tiled Leaflet map (via `react-leaflet`) above the forecast grid
when a location is active. It centers on the active `lat/lon`, marks it,
includes required attribution, and on click triggers a navigation to a new
`?lat=&lon=&name=` with reverse-geocoded name.

The map component is client-only (`dynamic({ ssr: false })`) — Leaflet
depends on `window`/`document`. SSR placeholder preserves layout footprint.

## Out of scope

- Vector tiles, custom basemaps
- Persistent user-pinned locations
- Map overlays for weather radar / precipitation

## References

- PRD: FR-MAP-01..05, TC-MAP-01, NFR-COST-01, BC-PRIVACY-01
- ADR-0002 — OSM tile + attribution rule
- Leaflet: https://leafletjs.com, react-leaflet: https://react-leaflet.js.org
- Open-Meteo reverse-geocoding: https://geocoding-api.open-meteo.com/v1/reverse
