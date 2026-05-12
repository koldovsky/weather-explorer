# Design — shell + city-search

## Layering

```
app/page.tsx                    server component, route-level shell
  └── components/shell/Header.tsx                server, brand + theme indicator
  └── components/shell/Footer.tsx                server, attribution + credits
  └── components/search/CitySearch.tsx           client, controls location
        └── lib/weather/geocoding.ts             pure, typed Open-Meteo client

lib/weather/schemas.ts          Zod schemas for Open-Meteo responses
lib/i18n/uk.ts                  Ukrainian product strings
lib/i18n/en.ts                  English fallback
app/globals.css                 design tokens from DESIGN.md
```

## Key decisions

### 1. `lib/weather/*` is framework-free

No `next/*`, no `react`, no DOM. Schemas + fetch wrappers only. This unlocks
100% unit-testability and respects `TC-PURE-01`.

### 2. Geocoding fetch lives in a client component

Open-Meteo geocoding is keyless and CORS-friendly. We could do it in a server
Route Handler, but doing it from the client removes a network hop and avoids
hydration mismatch on URL-driven state. The trade-off (small extra client JS)
is acceptable because the response is tiny.

### 3. URL is the source of truth for active location

`?lat=&lon=&name=` is the canonical location. The client component reads
`useSearchParams()` and reflects user selection back via `router.replace`.
This lets us share URLs and bookmark cities for free.

### 4. Debounce 250 ms

Hand-rolled `setTimeout` debounce inside the input handler. No external
library — vanilla closure inside `useEffect`. Cancels on input change and on
unmount.

### 5. Tailwind 4 + DESIGN.md tokens

`app/globals.css` overrides shadcn's neutral palette with DESIGN.md Linear
tokens (canvas `#010102`, surface `#0f1011`, primary `#5e6ad2`, ink `#f7f8f8`).
Dark theme is the default; light variants are deferred to a later capability.

### 6. Suggestion picker is a `<div>` with `role="listbox"`

Not a shadcn Combobox in the first ship — keep it small. We can swap to
shadcn primitives in a follow-up if the basic version proves clunky.
Keyboard support: ArrowUp / ArrowDown / Enter / Escape.

### 7. Validation with Zod

`lib/weather/schemas.ts` exports `GeocodingResponseSchema`. The fetch wrapper
parses with `.safeParse(...)` and converts to a discriminated `Result<T, E>`.

## Trade-offs considered

- **Form with submit vs live debounced suggestions** — chose debounced live;
  matches "explorer" feel and FR-SEARCH-01
- **Server Action for geocoding** — possible, but adds latency for no benefit
  given the API is keyless and CORS-OK
- **shadcn Combobox primitive** — beautiful but more state-management surface
  than needed for v1. Roll it in if the simple `<ul>` feels janky

## Risks

- Open-Meteo geocoding occasionally returns multiple identical-looking entries
  for large cities (Київ, Kyiv, etc.). Mitigation: dedupe by `(country_code, admin1, name)`
- CORS / network blips on demo machine. Mitigation: handle 4xx/5xx as
  "Nothing found" inline; no error toast (FR-SEARCH-05)
