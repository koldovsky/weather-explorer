# Design — map

## Layering

```
components/map/LocationMap.client.tsx   client, react-leaflet, no SSR
components/map/LocationMapMount.tsx     server, next/dynamic({ ssr: false })
lib/weather/reverse-geocoding.ts        pure, calls Open-Meteo reverse geocoding
lib/weather/schemas.ts                  reused GeoLocationSchema
```

## Key decisions

### 1. Strict client-only render via `next/dynamic`

Leaflet hits `window` on import. The mount component does:

```ts
const LocationMap = dynamic(() => import("./LocationMap.client"), {
  ssr: false,
  loading: () => <Skeleton />,
});
```

The SSR placeholder has identical width/height so CLS does not regress.

### 2. Attribution as a Leaflet TileLayer prop

```ts
<TileLayer
  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  maxZoom={19}
/>
```

This makes attribution part of the map UI (small bottom-right chip Leaflet
draws by default), in addition to the footer attribution already in shell.

### 3. Click → navigation

A small `<ClickHandler />` inside `MapContainer` listens for `click` events,
calls `searchCities` reverse-geocoding (or by reverse coordinates) and pushes
`router.push('?lat=&lon=&name=...')`. The forecast re-fetches automatically
on the next render.

### 4. CSS injection

Leaflet ships its own `leaflet.css`. Import it in `app/layout.tsx` so it is
available globally (Leaflet pannes break without the CSS).

### 5. Marker icon path workaround

Leaflet's default icon URLs assume webpack-style imports. With Turbopack and
React 19, we override icons by setting `L.Icon.Default.prototype._getIconUrl`
to undefined and using explicit `iconUrl` / `iconRetinaUrl` / `shadowUrl` from
CDN.

## Trade-offs

- **Leaflet vs MapLibre** — Leaflet is smaller and simpler for raster tiles
- **CDN icons vs local** — CDN keeps the bundle small; if the workshop is
  offline, swap to local URLs
- **Reverse geocoding** — Open-Meteo doesn't have a true reverse-geocoding
  endpoint. We approximate by searching the nearest known city via a small
  bounding-box `searchCities` call OR by passing raw coordinates as the name.
  For MVP we just set `name = "${lat.toFixed(2)}, ${lon.toFixed(2)}"` if no
  better name is available

## Risks

- Tile rate limiting under viral load — see ADR-0002 mitigation
- React 19 strict mode + Leaflet has a known double-mount issue in dev that
  can leave a ghost map container. Mitigation: assign `key` based on `lat,lon`
