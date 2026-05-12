# Tasks — map

- [x] Branch `2026-05-12-add-map`
- [x] Install `leaflet`, `react-leaflet`; `-D @types/leaflet`
- [x] Spec + proposal + design.md
- [x] Import `leaflet/dist/leaflet.css` in `app/layout.tsx`
- [x] Add `lib/weather/reverse-geocoding.ts` — `nearestCity(lat, lon)` using `searchCities` with small bbox fallback to lat/lon string
- [x] Create `components/map/LocationMap.client.tsx` — `MapContainer`, `TileLayer` (OSM), `Marker`, click handler
- [x] Create `components/map/LocationMapMount.tsx` — `next/dynamic({ ssr: false })` wrapper
- [x] Update `app/page.tsx` to render `<LocationMapMount />` above forecast when location present
- [x] Marker icon URLs fixed for Turbopack via prototype override
- [x] Lint, typecheck, build green
- [x] Browser verify: SSR HTML has map mount skeleton; client-side leaflet container appears (manual)
- [x] `openspec validate --all --strict` green
- [x] Recording in `docs/qa/recordings/map.md`
- [x] Traceability rows for FR-MAP-*
- [x] Baseline `openspec/specs/map/spec.md`; archive change folder
