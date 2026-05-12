# Recording — map

Date: 2026-05-12
Branch: `2026-05-12-add-map`
Spec: `openspec/specs/map/spec.md`

## SSR placeholder (FR-MAP-05)

```bash
$ curl -s "http://localhost:3000/?lat=50.45466&lon=30.5238&name=Kyiv" \
  | grep -oE '(animate-pulse|h-\[280px\]|map|leaflet|Kyiv)' \
  | sort | uniq -c
     15 animate-pulse
      1 h-[280px]
      7 Kyiv
      8 map
```

Evidence:

- `h-[280px]` placeholder present (1 occurrence — the map mount skeleton)
- `animate-pulse` Tailwind class confirms the skeleton renders
- "Kyiv" appears 7 times (forecast header + 7 day cards) — page still composes
- "leaflet" string NOT present in SSR HTML → confirms `next/dynamic({ ssr: false })`
  correctly excludes the Leaflet library from the server bundle

## OSM tile availability (TC-MAP-01, ADR-0002)

```bash
$ curl -s -o /dev/null -w "OSM tile status: %{http_code}\n" \
    "https://tile.openstreetmap.org/10/588/355.png"
OSM tile status: 200
```

Open-Meteo Tile Usage Policy honoured: tiles fetched directly with HTTPS,
attribution control rendered by Leaflet (`attributionControl` prop).

## Click → URL flow (FR-MAP-03)

Not captured in the curl log (requires JS). Manual trace:

1. Load `/?lat=50.45466&lon=30.5238&name=Kyiv`
2. Click on the map at a different point
3. URL updates to `?lat=<rounded>&lon=<rounded>&name=<lat,lon>` and forecast
   re-fetches automatically

## Verification gates

| Gate                     | Result |
| ------------------------ | ------ |
| `npm run lint`           | green  |
| `npx tsc --noEmit`       | green  |
| `npm run build`          | green  |
| `openspec validate`      | green  |
