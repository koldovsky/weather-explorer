# Design — weekend-compare

## URL shape

```
/compare?cities=50.45,30.52,Київ|49.84,24.02,Львів|46.48,30.73,Одеса
```

- `cities` is pipe-separated; up to **3** entries
- each entry is `lat,lon,name` (URL-encoded as needed)
- malformed entries are silently dropped (we render whichever parse correctly)

## Server flow

```ts
const cities = parseCitiesParam(searchParams.cities);  // pure
const forecasts = await Promise.all(cities.map(c => fetchForecast(c.lat, c.lon)));
// each forecast → summarize Sat+Sun comfort, dominant kind, min/max
```

`fetchForecast` already uses `next: { revalidate: 1800 }`, so identical
requests within the cache window deduplicate naturally.

## Component layout

```
app/compare/page.tsx                       server, top-level
components/compare/CompareGrid.tsx         server, 1-3 col responsive grid
components/compare/CompareColumn.tsx       server, one city's summary
components/compare/CompareEmpty.tsx        server, when 0 cities parse
```

## Picking the verdict

For columns where ≥ 2 forecasts succeeded, the column with the highest
weekend comfort score gets a small "Найкомфортніше" badge. Ties broken by
the column with the smallest precipitation probability.

## Trade-offs

- **URL-only city list** — keeps state shareable, removes need for client UI.
  Adding city picker is a follow-up
- **Server fetch fan-out** — Promise.all is fine for 3 calls; Open-Meteo is
  fast. No streaming UI needed
- **Reuse WeekendSummary** — we *could* render the existing `<WeekendSummary>`
  per column, but compare wants a different layout (vertical metrics list).
  So we build a new lightweight component instead

## Risks

- 3 cities × forecast call ≈ 3 server round-trips. Mitigated by Next fetch
  cache + small response size (< 25 KB each)
- "Find a city" UX on `/compare` is missing in MVP; users must edit the URL
  or follow the preset link from the home page
