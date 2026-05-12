# ADR-0002 — Use OpenStreetMap tiles directly with attribution

- Status: **accepted**
- Date: 2026-05-12
- Decision driver: NFR-COST-01, TC-MAP-01, FR-MAP-04, BC-DEMO-01

## Context

The map capability needs raster tiles. Commercial providers (Mapbox, MapTiler,
Stadia, Google Maps) all require API keys or accounts. The workshop must be
reproducible by audience members in five minutes, which rules out anything
behind a sign-up.

OpenStreetMap's tile server (`tile.openstreetmap.org`) is publicly accessible
with no API key. Its Tile Usage Policy requires:

- HTTPS URLs only
- Visible "© OpenStreetMap contributors" attribution
- A valid HTTP `User-Agent` (Leaflet does not need a custom UA for browser fetches)
- A valid HTTP `Referer` header (browsers send this by default; we must not
  override `Referrer-Policy` to `no-referrer`)
- Tile caching for ≥ 7 days (browsers do this; CDN/Service-Worker caching is
  optional)
- No bulk download / scraping

Traffic guidance: < 1 000 visits / day is fine to hit OSM directly.

## Decision

Use `https://tile.openstreetmap.org/{z}/{x}/{y}.png` as the only tile source
for the MVP. Render attribution as required by FR-MAP-04, bottom-right of the
map container, with foreground color from DESIGN.md `ink-subtle` on a
`hairline`-bordered chip for contrast.

Do not introduce a custom tile cache, proxy, or alternative provider in the
MVP.

## Consequences

- **Positive:** zero infra cost, zero keys, fully reproducible from a fresh
  clone
- **Positive:** Map capability ships in one PR with no env vars or platform
  setup
- **Negative:** if the workshop deck site receives a viral traffic spike, OSM
  may rate-limit. Mitigation: workshop slides link to the live demo via QR;
  realistic concurrent load is < 50 users — well within policy
- **Negative:** OSM cartography is busy; doesn't match Linear's quiet
  aesthetic perfectly. Mitigation: apply a subtle CSS `filter: grayscale(0.3)
  contrast(0.95)` on the tile layer (test for legibility; can be removed
  if it hurts readability)

## Alternatives considered

- **Mapbox / MapTiler / Stadia** — require keys; conflict with NFR-COST-01
- **Self-hosted tile server** — overkill for workshop scope
- **Stamen / Carto / Esri free tiers** — still require sign-up or attribution
  quirks that distract from the workshop content
- **No map at all** — kills the demo's most visually compelling capability

## Follow-ups

- If FR-MAP-* throws "402 / 429" in browser-verify recordings, switch to a
  fallback provider via env var `NEXT_PUBLIC_TILE_URL` and document here
- Revisit if the demo becomes a long-lived service receiving > 1 000 visits / day
