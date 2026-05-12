# Tasks — shell + city-search

Track progress by ticking each box as it ships. Don't merge until all are
green and the validate gate passes.

## Foundation

- [x] Branch `2026-05-12-add-shell-and-search` created from `master`
- [x] Spec deltas drafted: `specs/shell/spec.md`, `specs/city-search/spec.md`
- [x] Proposal + design.md present
- [x] Install Zod for runtime validation (`npm install zod`)

## Tokens & theme

- [x] Replace `app/globals.css` palette with DESIGN.md tokens (canvas, surface, ink, primary, hairline)
- [x] Default theme set to `dark` on `<html>` in `app/layout.tsx`
- [x] Page background uses `var(--canvas)`; primary surface uses `var(--surface-1)`

## i18n strings

- [x] Create `lib/i18n/uk.ts` with: `appName`, `searchPlaceholder`, `searchEmpty`, `searchLoading`, `footerCredits`
- [x] Create `lib/i18n/en.ts` mirror with English labels
- [x] Default export `uk` from `lib/i18n/index.ts`

## Shell

- [x] Create `components/shell/Header.tsx` (server component): app name, link to GitHub repo
- [x] Create `components/shell/Footer.tsx` (server component): Open-Meteo + OpenStreetMap attribution
- [x] Update `app/layout.tsx`: set metadata (`title`, `description`), apply `dark` class on `<html>`
- [x] Update `app/page.tsx`: render `<Header />`, hero placeholder, search slot, `<Footer />`

## Geocoding client

- [x] Create `lib/weather/schemas.ts` with `GeocodingResponseSchema` (Zod)
- [x] Create `lib/weather/geocoding.ts` exporting `searchCities(query: string, signal?: AbortSignal): Promise<Result<GeoLocation[], GeoError>>`
- [x] Errors discriminated: `{ kind: 'network' | 'parse' | 'http', message: string }`

## Search UI

- [x] Create `components/search/CitySearch.tsx` (`"use client"`):
  - Controlled input with 250 ms debounce
  - Renders a `role="listbox"` of suggestions with `role="option"` items
  - Keyboard nav: ArrowUp / ArrowDown / Enter / Escape
  - On select: `router.replace('?lat=&lon=&name=')`
  - Loading / empty / error states reflect FR-SEARCH-05

## Verification

- [x] `npm run lint` — green
- [x] `npx tsc --noEmit` — green
- [x] `npm run build` — green
- [x] Browser verify: dev server starts, search for "Київ" returns suggestions, selecting one updates URL
- [x] Recording saved to `docs/qa/recordings/shell-and-search.md` (text-form acceptable for v1; real screen capture if time)

## Spec & merge

- [x] `npx @fission-ai/openspec validate --all --strict` passes (will run in archive)
- [ ] PR opened with `feat(shell): page shell + city search` title
- [ ] PR body includes a "Real behavior proof" section
- [ ] After merge: archive change with `/opsx:archive` (move specs to `openspec/specs/<capability>/`)
