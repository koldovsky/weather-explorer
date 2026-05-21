# Workshop Journal — DOU Day 2026 Weather Explorer

Append-only chronicle of every fase / capability we ship. Latest entries at the
**bottom**. Each entry: timestamp, phase, commands actually run, files touched,
PR link, lessons. This file is the source from which the workshop slides will
be backported (`pages/practice/04-demo-walkthrough.md` in the slides repo).

Format per entry:

```
## YYYY-MM-DD HH:MM (Phase N — short title)

- Why: ...
- Commands: ...
- Files: ...
- PR: ...
- Recording: ...
- Lessons: ...
```

---

## 2026-05-12 22:54 (Phase 0a — Cursor + model config)

- Why: pre-conditions for agentic workflow, set up once outside git
- Decisions:
  - **Privacy Mode: ON** in Cursor settings (opt-out of training)
  - Models: Claude 4.6 Opus for planning, Claude 4.6 Sonnet / GPT-5.2-codex for apply
  - Reasoning effort: high
  - Auto-run allow-list: `npm`, `npx`, `git`, `gh`, `vercel`
  - Active plugins: Vercel (already), context7 (provides MCP via plugin too)
- Note: this step is not committed; it's documented here for reproducibility
- Lessons: AI hallucinates less when scaffolding is deterministic. The very
  first investment is in **agent permission boundaries** and **fresh-doc
  channels**, not in code

## 2026-05-12 22:54 (Phase 0b — Deterministic bootstrap)

- Why: pin a known, reproducible foundation. AI never invents file structure
- Commands:
  ```bash
  npx --yes create-next-app@latest 2026-dou-day-workshop-project \
    --typescript --app --tailwind --eslint \
    --no-src-dir --import-alias "@/*" --use-npm --yes
  npx --yes shadcn@latest init -d -y
  npx --yes @fission-ai/openspec@latest init --tools cursor,claude
  ```
- Files (highlights):
  - `package.json` — Next 16.2.6, React 19.2.4, Tailwind 4
  - `AGENTS.md` — Next.js 16 guardrail (default from create-next-app)
  - `CLAUDE.md` — `@AGENTS.md` pointer (default)
  - `.cursor/skills/` and `.claude/skills/` — 4 OpenSpec lifecycle skills each
  - `.cursor/commands/opsx-{explore,propose,apply,archive}.md`
  - `components/ui/button.tsx`, `lib/utils.ts` (shadcn baseline)
- Commit: `d4e8923 chore: scaffolding (next 16.2 + react 19.2 + tailwind 4 + shadcn + openspec)`
- Lessons:
  - Next.js 16 ships AGENTS.md by default — anti-stale-knowledge prompt baked in
  - shadcn CLI no longer takes `--base-color` flag; use `-d` defaults + `init -y`
  - OpenSpec npm name is `@fission-ai/openspec`, not `@openspec/cli`
  - `--tools cursor,claude` ensures slash-commands are written to both IDE folders

## 2026-05-12 23:00 (Phase 1 — MCP + skills + codebase intel)

- Why: open three channels (fresh docs, browser, deploy) and seed rule corpora
- Commands:
  ```bash
  npx --yes skills@latest add vercel-labs/agent-skills -a cursor -y
  npx --yes skills@latest add JuliusBrussee/caveman -a cursor -y
  npx --yes fallow@latest --format json > docs/architecture/fallow-baseline.json
  ```
- Files:
  - `.cursor/mcp.json` + `.mcp.json` — shared MCP contract (context7, chrome-devtools)
  - `.agents/skills/vercel-react-best-practices/` + 6 other Vercel packs
  - `.agents/skills/caveman/` + 6 caveman variants
  - `skills-lock.json` — pinned skill versions
  - `docs/architecture/fallow-baseline.json` — pre-feature baseline metrics
- Lessons:
  - Skills CLI installs to `.agents/skills/` (universal), not `.cursor/skills/`
    even with `-a cursor`. Cursor still reads them because `AGENTS.md` documents
    both locations
  - Vercel MCP comes from the Cursor plugin (no need to list in `.cursor/mcp.json`)
  - `fallow --format json` (not `--json`) for machine-readable output
  - Baseline shows 25% dead code already — that's the just-scaffolded shadcn button
    and utils, expected. Will drop as we use them in capabilities
- Commit: `feat(phase-1): MCP contract + skills + fallow baseline`

## 2026-05-12 23:01 (Phase 2 — AGENTS.md + journals)

- Why: AGENTS.md is the compiler-grade contract; without it, downstream phases
  enforce nothing. Journals make state visible across sessions
- Files:
  - `AGENTS.md` — extended Next.js default with handoff protocol, import
    boundaries, DoD per capability, verification gates, MCP contract, skill
    locations, privacy & cost rules
  - `docs/current-state.md` — live state, "where are we now" memory bank
  - `docs/workshop-journal.md` — this file, append-only history
  - `.cursor/rules/project-conventions.mdc` — alwaysApply rule with language,
    TypeScript, import, component, testing conventions
- Lessons:
  - Keep the BEGIN/END `nextjs-agent-rules` marker block from create-next-app —
    Next.js 16 docs reference it for auto-injection on future upgrades
  - The handoff protocol is the only step that scales to multi-session agentic
    work; without it every new session spends ~30 min re-discovering state
- Commit: `0eaa4cd feat(phase-2): AGENTS.md contract + journals + .cursor/rules`

## 2026-05-12 23:02 (Phase 3 — PRD + product-brief)

- Why: stable IDs (FR/NFR/TC/BC) are the only mechanism that survives across
  specs, tests, recordings, and slides. Without them traceability is wishful
- Files:
  - `docs/product-brief.md` — narrative, 1-pager: pitch, problem, user, solution
    shape, why this demo, non-goals, success criteria, stack rationale
  - `docs/prd.md` — formal requirements:
    - `FR-SHELL-*`, `FR-SEARCH-*`, `FR-FORECAST-*`, `FR-MAP-*`,
      `FR-COMFORT-*`, `FR-ANIM-*`, `FR-COMPARE-*`
    - `NFR-PERF-*`, `NFR-A11Y-*`, `NFR-COST-*`, `NFR-OBS-*`, `NFR-DX-*`, `NFR-I18N-*`
    - `TC-STACK-*`, `TC-DEPLOY-*`, `TC-DATA-*`, `TC-MAP-*`, `TC-PURE-*`
    - `BC-PRIVACY-*`, `BC-BRAND-*`, `BC-DEMO-*`
- Lessons:
  - Splitting brief vs PRD keeps the human-readable story and the machine-
    referenceable contract decoupled. Brief is for stakeholders / slide intro;
    PRD is for specs and tests
  - Status field (`proposed` / `accepted` / `shipped` / `dropped`) is more
    useful than a binary checkbox; it survives reorgs of the document

## 2026-05-12 23:05 (Phase 4 — DESIGN.md + ADRs)

- Why: one shared aesthetic for every capability; otherwise the demo ends as
  five mismatched UIs
- Commands:
  ```bash
  npx --yes getdesign@latest add linear.app
  ```
- Files:
  - `DESIGN.md` — Linear-inspired design system, 548 lines (tokens, type,
    spacing, components, motion) installed by `getdesign` CLI
  - `docs/adr/0001-design-system-from-getdesign-md.md` — why Linear, why
    getdesign, alternatives considered (Apple / Vercel / Stripe / scratch)
  - `docs/adr/0002-osm-tiles-and-attribution.md` — why OSM raw tiles, what the
    Tile Usage Policy requires, fallback strategy
- Lessons:
  - `npx getdesign@latest add <site>` is the cheapest "import a design system"
    one-liner in the whole industry. The output is large but it's all tokens
    and patterns, not boilerplate
  - Pinning DESIGN.md aesthetic **before** any capability ships removes a
    whole class of bikeshedding from later PRs
  - ADRs at this stage are not "decisions written down for legal" — they are
    **search anchors**: a future agent reading PR diffs can grep
    `docs/adr/` and learn intent without re-deriving it

## 2026-05-12 23:07 (Phase 5 — MVP capability plan)

- Why: explicit dependency graph turns "build the MVP" into a queue of small,
  reviewable units. Without it, the agent invents a structure each session
- Files:
  - `docs/mvp-capability-plan.md` — Mermaid graph + capability table + suggested
    parallel sessions (A: shell+search, B: forecast||map, C: comfort||anim,
    D opt: compare)
- Lessons:
  - 7 capabilities feels right for a workshop: small enough to ship 5-6 in a
    realistic session, large enough that the graph is non-trivial
  - Listing "parallelisable with" in the capability table is the bridge into
    Phase 8 (worktrees) — without it parallelism is hand-wavy
  - "Stop conditions" section pre-empts the classic agent failure mode of
    grinding on a stuck step forever

## 2026-05-12 23:20 (Phase 6 — first capability: shell + city-search)

- Why: real product surface to host every downstream capability; demonstrates
  the full OpenSpec lifecycle on the smallest meaningful slice
- Branch: `2026-05-12-add-shell-and-search`
- OpenSpec artifacts:
  - `proposal.md` — problem / solution / scope
  - `design.md` — layering, decisions, risks
  - `tasks.md` — 22 checkboxes, all green
  - `specs/{shell,city-search}/spec.md` — 4 + 4 requirements; validated strict
- Code shipped:
  - `lib/weather/schemas.ts` — Zod schema for Open-Meteo geocoding response
  - `lib/weather/geocoding.ts` — `searchCities()` with `Result<T, E>` discriminated
    error type; dedupes by `(name, country_code, admin1)` keeping max population
  - `lib/i18n/{uk,en,index}.ts` — UK-first strings, EN fallback, typed `StringsTable`
  - `components/shell/{Header,Footer}.tsx` — server components, attribution
  - `components/search/CitySearch.tsx` — `"use client"`, combobox + listbox a11y
    semantics, debounced 250 ms, URL-driven via `useSearchParams` + `router.replace`,
    derived `phase` from snapshot (no `setState` in effect body)
  - `app/{layout,page}.tsx`, `app/globals.css` — DESIGN.md Linear tokens
    (`#010102` canvas, `#5e6ad2` primary), Geist sans/mono, dark by default
- Verification:
  - `npm run lint` ✓ (1 round of fixes: derived state instead of `setState in effect`)
  - `npx tsc --noEmit` ✓ (1 round of fixes: widened `StringsTable` type so en.ts
    can satisfy uk.ts shape)
  - `npm run build` ✓ — static prerender of `/`
  - SSR verified via curl: title + hero + placeholder render server-side
  - Open-Meteo geocoding verified directly via curl: returns Київ/Kyiv with
    UA admin1 and population for dedupe
  - `npx @fission-ai/openspec validate --all --strict` ✓ for change + baseline
- Artifacts:
  - `docs/qa/recordings/shell-and-search.md` — text-form behavior proof (will
    be screen recording in later iterations)
  - `docs/qa/traceability-matrix.md` — 15 rows, FR-SHELL-* and FR-SEARCH-*
    marked shipped
- Archive:
  - Specs copied to `openspec/specs/{shell,city-search}/spec.md` with
    `## Purpose` + `## Requirements` headings (baseline format differs from
    change deltas which use `## ADDED Requirements`)
  - Change folder moved to `openspec/changes/archive/2026-05-12-add-shell-and-search/`
- Lessons:
  - OpenSpec `--strict` requires SHALL/MUST in each requirement statement.
    First validation pass failed on 8 requirements; rewriting added 5 minutes
  - Baseline spec format (`## Purpose` + `## Requirements`) differs from
    change spec format (`## ADDED Requirements`). Two-step archive: write
    baseline files, then move change to `archive/`. Document this in
    `pages/practice/01-greenfield-process.md` Phase 6 section later
  - React 19 / Next 16 lint rules are sharper than React 18. `setState`
    synchronously inside `useEffect` body is now flagged. The fix is to
    derive state instead — cleaner code anyway
  - `as const` on an i18n table makes locales incompatible. Define a
    `StringsTable` type explicitly, then assign each locale to it
  - Server-rendering a search component requires `<Suspense>` boundary
    because `useSearchParams` opts the parent route into dynamic rendering
    unless wrapped

## 2026-05-12 23:25 (Phase 6 — capability: forecast)

- Why: the first piece of real product value — 7 days of cards + 48-h chart
- Branch: `2026-05-12-add-forecast`
- Files:
  - `lib/weather/schemas.ts` — added `DailyForecastSchema`, `HourlyForecastSchema`, `ForecastResponseSchema`
  - `lib/weather/forecast.ts` — typed `fetchForecast(lat, lon)` with Next.js
    `fetch({ next: { revalidate: 1800 } })` cache hint
  - `lib/weather/icons.ts` — WMO code → emoji + Ukrainian label (pure)
  - `lib/weather/format.ts` — temperature / weekday / time / wind / percent (Intl-based, pure)
  - `lib/weather/select-hourly.ts` — pure window selector to extract 48 h "from now" without
    leaking `Date.now()` into render bodies for downstream consumers
  - `components/forecast/{DayCard,ForecastGrid}.tsx` — server components
  - `components/forecast/HourlyChart.tsx` — `"use client"` Recharts AreaChart
    with DESIGN.md tokens (#828fff stroke, surface-2 tooltip bg)
  - `components/forecast/ForecastPanel.tsx` — async server wrapper, fetch + compose
  - `app/page.tsx` — reads `searchParams` (Next 16 awaitable), conditionally renders panel
- Verification:
  - `npm run lint` ✓ (1 fix: eslint-disable on `Date.now()` in server component with rationale comment)
  - `npx tsc --noEmit` ✓ (1 fix: Recharts Tooltip formatter signature)
  - `npm run build` ✓ — `/` flipped to dynamic (`ƒ`) due to searchParams
  - SSR verified via curl: 7 Опади/Вітер pairs, Світанок/Захід, 10 weather emojis
- Archive: baseline `openspec/specs/forecast/spec.md`; change folder → `openspec/changes/archive/`
- Lessons:
  - Next 16 `searchParams` is a Promise — must `await` and the page component
    must be `async`. Lint will catch the missing await
  - React 19 lint rule `react-hooks/purity` flags `Date.now()` and `new Date()`
    even in server components. For demo, eslint-disable with rationale is fine;
    long-term, prefer reading time from a request header
  - Recharts ResponsiveContainer warns about `width(-1)/height(-1)` on SSR.
    Cosmetic — first client paint fills correctly. If we want clean logs,
    dynamic-import the chart with `ssr: false`
  - Putting WMO icons in a pure module (`lib/weather/icons.ts`) lets us swap
    emojis for an SVG set later without touching components

## 2026-05-12 23:35 (Phase 6 — capability: map)

- Why: spatial confirmation + secondary input. OSM = keyless, perfect demo
- Branch: `2026-05-12-add-map`
- Files:
  - `lib/weather/reverse-geocoding.ts` — best-effort `nearestCityName(lat, lon)`
    (Open-Meteo has no real reverse endpoint; returns coord label for now)
  - `components/map/LocationMap.client.tsx` — `MapContainer`, OSM `TileLayer`
    with attribution, `Marker` at active location, `ClickHandler` for nav,
    `CenterOnLocation` to re-center on URL change
  - `components/map/LocationMapMount.tsx` — `"use client"` wrapper using
    `next/dynamic({ ssr: false })` and a matching skeleton fallback
  - `app/layout.tsx` — `import "leaflet/dist/leaflet.css"`
  - `app/page.tsx` — render `<LocationMapMount />` above forecast
  - `components/forecast/ForecastPanel.tsx` — drop `mt-12` (parent owns spacing)
- Verification:
  - `npm run lint`, `tsc --noEmit`, `npm run build` ✓
  - SSR: skeleton renders with `h-[280px] animate-pulse`; no Leaflet code
    leaks to server HTML (confirms `ssr: false` works)
  - OSM tile spot check: `tile.openstreetmap.org/10/588/355.png` returns 200
- Archive: baseline `openspec/specs/map/spec.md`; change → archive
- Lessons:
  - `next/dynamic({ ssr: false })` must be called inside a client component
    (`"use client"` directive on the wrapper). Server components cannot pass
    `ssr: false` directly
  - Leaflet's default marker icons need URL overrides for Turbopack. Standard
    fix: delete `L.Icon.Default.prototype._getIconUrl` and mergeOptions with
    explicit CDN URLs (1.9.4 pinned)
  - Using `key={`${lat},${lon}`}` on `MapContainer` sidesteps React 19 strict-
    mode double-mount weirdness that can leave a ghost map
  - Open-Meteo has no reverse-geocoding endpoint; for MVP we accept the
    coordinate string as the `name` after a map click. Future ADR if we need
    real reverse geocoding

## 2026-05-12 23:42 (Phase 6 — capability: comfort-score)

- Why: turn numbers into a verdict; demonstrate test-driven pure-function work
- Branch: `2026-05-12-add-comfort-score`
- Files:
  - `lib/scoring/comfort.ts` — `comfortScore({ tempMaxC, tempMinC,
    precipProbability, windKmh, weatherCode }) → { value, band, rationale }`
    using weighted bands (temp 0.45, precip 0.25, wind 0.20, kind 0.10) and
    a small decision tree for UA rationale (≤ 80 chars, no emojis)
  - `lib/scoring/comfort.test.ts` — Vitest with 5 cases (warm/cold/borderline
    /extreme/sampled)
  - `vitest.config.ts` — node environment, `@/*` alias
  - `package.json` — `test`, `test:watch`, `typecheck` scripts; added
    `vitest`, `@vitejs/plugin-react`, `jsdom` to devDeps
  - `components/forecast/ComfortBadge.tsx` — compact badge per day, full
    badge for weekend summary, color tones from band (good/ok/bad)
  - `components/forecast/WeekendSummary.tsx` — Sat+Sun lookup, summarize
    averages, highlighted card above grid
  - `components/forecast/DayCard.tsx` — adds badge alongside metrics
  - `components/forecast/ForecastPanel.tsx` — renders `<WeekendSummary />`
    above `<ForecastGrid />`
- Verification:
  - `npm run lint`, `tsc --noEmit`, `npm test` (5/5), `npm run build` ✓
  - SSR: curl shows "Вихідні", "Сухо й комфортно", 12 emerald + 4 amber tones
- Archive: baseline `openspec/specs/comfort-score/spec.md`; change → archive
- Lessons:
  - Vitest config with `@/*` alias mirrors `tsconfig.json` — keeps tests
    readable and consistent with app code
  - Putting the decision tree in a *separate* function (`rationaleOf`) makes
    it independently testable later if rationale logic grows
  - Rounding to integer at the very end (not per band) keeps the weighted
    average stable; rounding per band can drift the final score by ±2
  - Color tones via Tailwind semantic classes (`bg-emerald-500/15` etc.) keep
    DESIGN.md tokens single-source — the badge color is *semantic* (good /
    ok / bad), not a hex literal

## 2026-05-12 23:48 (Phase 6 — capability: animated-bg)

- Why: an "alive" hero. The app should react visually to the forecast
- Branch: `2026-05-12-add-animated-bg`
- Files:
  - `lib/weather/derive.ts` — pure `deriveCurrentEnvironment(daily, hourly,
    nowMs) → { kind, isNight }`. Picks nearest hourly weather code; falls
    back to daily; sunrise/sunset bounds with 18:00-06:00 fallback
  - `lib/weather/derive.test.ts` — 5 Vitest cases (10 total tests in suite)
  - `components/background/Backdrop.module.css` — keyframes + per-kind
    accents (sun, moon, clouds, rain, snow, fog, thunder flash, stars) +
    `prefers-reduced-motion: reduce` short-circuit
  - `components/background/WeatherBackdrop.tsx` — server component, picks
    theme + composes layers, `aria-hidden`
  - `app/page.tsx` — `pickBackdrop(location)` fetches forecast once and
    feeds both the panel and the backdrop with shared data
- Verification:
  - lint / tsc / 10 Vitest tests / build all ✓
  - SSR data-attrs verified: `data-kind="cloudy" data-night="true"` for
    Kyiv at 23:42; default `partly-cloudy` for empty home
- Archive: baseline `openspec/specs/animated-bg/spec.md`; change → archive
- Lessons:
  - Pure CSS backdrop is dramatically cheaper than canvas/JS. 0 KB to client
    bundle. SSR-renders identically to client. Pause-on-reduced-motion via
    a single `@media` rule
  - The "share fetched forecast between backdrop and forecast panel" question
    — currently both call `fetchForecast()`. Next.js dedupes identical fetches
    within the same render, so this is fine; if we ever pull from different
    sources we'd lift the fetch to `page.tsx`
  - `data-kind` + `data-night` attributes make the backdrop trivially
    testable via curl-grep (covered in `docs/qa/recordings/animated-bg.md`)
  - For a future polish: bump cloud drift duration on Safari (no
    will-change support penalty), and add a snow density variant

## 2026-05-12 23:50 (Phase 6 — capability: weekend-compare)

- Why: side-by-side weekend forecast for 2-3 cities — a planner UX
- Branch: `2026-05-12-add-weekend-compare`
- Files:
  - `lib/compare/parse-cities.ts` — pure URL parser (`?cities=lat,lon,name|...`)
    with strict bounds checking, caps at 3, drops malformed segments
  - `lib/compare/parse-cities.test.ts` — Vitest 5 cases
  - `lib/compare/summarize-weekend.ts` — Sat+Sun indices → comfort avg, temp
    range, dominant weather kind
  - `app/compare/page.tsx` — server route, `Promise.all` fan-out, picks
    "best" by highest comfort
  - `components/compare/CompareGrid.tsx`, `CompareColumn.tsx`, `CompareEmpty.tsx`
  - `app/page.tsx` — adds "Порівняти кілька міст" CTA on the empty hero
- Verification:
  - 15 Vitest cases ✓ (comfort 5 + derive 5 + parse-cities 5)
  - lint / tsc / build all ✓
  - SSR confirmed: 3 city headings, "Найкомфортніше" badge once, malformed
    segment dropped, empty state with preset CTA
- Archive: baseline `openspec/specs/weekend-compare/spec.md`; change → archive
- Lessons:
  - URL-as-state for compare keeps shareability free. `?cities=` is human-
    readable and the parser is the single source of truth for what's "valid"
  - Server `Promise.all` across 3 forecast endpoints completes in ~300-500 ms
    locally; Next's fetch cache dedupes within the revalidate window
  - Keeping the "best pick" logic in `page.tsx` (not in the column) lets the
    column component stay agnostic — easier to reuse on a future "favorites"
    view
  - Linking from home avoids needing an "add city" client UI in MVP; if we
    want that, it becomes its own capability with shadcn `<Command>` and
    persisted state

## 2026-05-12 23:53 (Phase 7 — QA polish)

- Why: harden the "real behavior proof" culture before deploy
- Files:
  - `docs/qa/demo-script.md` — 10-step 5-minute walkthrough mapped 1:1 to
    the slides. Each step says what to do, point at, and say
  - `.github/PULL_REQUEST_TEMPLATE.md` — required "Real-behavior proof"
    section, verification gates checklist, traceability fields
  - `docs/qa/traceability-matrix.md` already covers FR-SHELL/SEARCH/FORECAST
    /MAP/COMFORT/ANIM/COMPARE + NFR-A11Y/COST + BC-PRIVACY rows
  - `docs/qa/recordings/*` — one file per capability (shell-and-search,
    forecast, map, comfort-score, animated-bg, weekend-compare)
- Verification: nothing changes in the app — these are process artifacts.
  `openspec validate --all --strict` still ✓ (7/7 specs).
- Lessons:
  - The PR template is the gate. If the "Real-behavior proof" section is
    empty or hand-wavy, the PR doesn't merge. This is the single biggest
    behavior change vs vibe-coding workflows
  - The demo script doubles as the slides outline — every "point at" in the
    script will become a screenshot or short video in `pages/practice/`
  - Recording files are *text-form proof* on purpose. Screencasts come from
    Phase 8. Text proofs are diff-able, grep-able, agent-readable

## 2026-05-12 23:56 (Phase 8 — git worktree parallelism)

- Why: prove the workflow that scales to 2+ agents/sessions in parallel
- What I did (live):
  1. `git branch demo-worktree-a` + `git branch demo-worktree-b`
  2. `git worktree add ../proj-worktree-a demo-worktree-a`
  3. `git worktree add ../proj-worktree-b demo-worktree-b`
  4. In each worktree: distinct doc-only commit
  5. Confirmed divergent histories via `git -C <wt> log --oneline`
  6. Cleaned up: `git worktree remove` + `git branch -D`
- Files:
  - `docs/qa/recordings/worktrees.md` — full transcript (commands +
    outputs), operational notes (node_modules per worktree, dev ports,
    shared baseline, shared-vs-private files), cleanup commands, fit-for
  - No source code changed (this is a process artifact)
- Verification:
  - Worktrees worked; both branches deleted; `git worktree list` shows only
    master at the end
- Lessons:
  - On Windows, worktrees Just Work in git bash — no symlink hacks needed
  - `node_modules` per worktree is the only real cost. Either accept it or
    use `pnpm` content-addressable store to share. On a fast SSD it's a
    non-issue
  - The shared-vs-private file boundary is the *interesting* design choice:
    `openspec/specs/` shared (after archive), `docs/current-state.md`
    private (lead reintegrates). Workshop talking point

## 2026-05-12 23:55 (Phase 9 — deploy artifacts)

- Why: ship to the public web; close the demo loop
- Files:
  - `.github/workflows/ci.yml` — `npm ci` → lint → typecheck → test →
    build → `openspec validate --all --strict`. Required on PRs to master
  - `vercel.json` — `framework: nextjs`, hardening headers
    (X-Content-Type-Options, Referrer-Policy, Permissions-Policy with
    geolocation opt-in)
  - `docs/deploy.md` — two paths to deploy: Vercel CLI and Vercel MCP from
    inside Cursor. Rollback. Hobby-tier cost notes
- Verification (all green locally):
  - `npm run lint` ✓
  - `npm run typecheck` ✓
  - `npm test` ✓ 15/15
  - `npm run build` ✓ (`/` ƒ, `/compare` ƒ, `/_not-found` ○)
  - `openspec validate --all --strict` ✓ 7/7 specs
- What required the user's hand: `npx vercel login` (interactive SSO).
  Everything after that — `link --project weather-explorer --yes --scope ...`
  and `deploy --prod --yes` — runs unattended in the agent loop
- Lessons:
  - Locking the CI matrix to the same 5 commands we run locally means "if
    it passes on my machine, it passes in CI" stays true
  - Setting `npm ci` in CI (not `npm install`) catches lockfile drift early
  - Adding `openspec validate --all --strict` as a CI gate means a stale
    archived change blocks the merge — exactly the contract we want
  - The `Permissions-Policy: geolocation=(self)` header keeps a future
    geolocation feature opt-in by default — good privacy posture for a
    demo, easy to widen later

## 2026-05-13 00:11 (Phase 9 — live deploy)

- Production URL: **https://weather-explorer-lemon.vercel.app**
- Deployment id: `dpl_CUrLAsSqL517tXgfYDEn1aYm5mv8`
- First fix applied during deploy:
  - First attempt failed with `npm ci` error
    `Missing: @emnapi/runtime@1.10.0 from lock file` on Vercel Linux
  - Root cause: optional platform-specific deps (Linux variants of native
    bindings) were absent from the lock file because the local `npm install`
    on Windows skipped them
  - Fix: `rm -rf node_modules package-lock.json && npm install` to regenerate
    a lock file that captures *all* platform optional deps. After re-deploy,
    `npm ci` on Vercel succeeded
  - Committed as `fix(deps): regenerate package-lock to satisfy npm ci on Vercel`
- Setup gotcha worth noting in the demo: I initially ran `npx vercel link`
  from the slides repo (`C:/Projects/dou/2026-dou-day-workshop`) — wrong
  directory. Cleanup: `rm -rf .vercel` + `npx vercel remove 2026-dou-day-workshop
  --yes`, then re-link from the demo project
- Smoke tests on the live URL (curl):
  - `GET /` → 200, `data-kind="partly-cloudy"`, hero + CTA rendered
  - `GET /?lat=50.45466&lon=30.5238&name=Kyiv` → 200, Світанок/Захід/Опади/
    Вітер present
- Lessons:
  - Always regenerate the lock file with a clean `npm install` *on the same OS
    family* as CI before the first deploy. Windows-only optional deps will
    bite you on Linux otherwise
  - `--scope` is required when the org/team is not in the local Vercel
    config; the CLI prints the next-step command verbatim, so just paste it
  - Running deploy from the *wrong* directory creates a project pointing at
    that repo (slides). Always pre-check `pwd` before `vercel link`

## 2026-05-13 01:17 (Phase 9 — GitHub + auto-deploy)

- Why: close the loop — every `git push` should ship to prod automatically
- Steps:
  1. `gh repo create koldovsky/weather-explorer --private --source=. --remote=origin`
  2. `git push -u origin master` — first CI run kicked in at GitHub Actions
  3. `npx vercel git connect` — Vercel linked the project to the GitHub repo
  4. Test push: `docs: add GitHub repo + auto-deploy line to current-state`
  5. Verified end-to-end:
     - GitHub Actions: 2/2 runs ✓ green (1m07s and 1m18s)
     - Vercel: 2 successful deploys (CLI initial + GitHub-triggered)
     - `weather-explorer-r9gn0b1i3...` Ready in 47s purely from `git push`
     - Aliased to `weather-explorer-lemon.vercel.app` automatically
- Lessons:
  - `gh repo create --source=. --remote=origin` is the one-shot incantation
    that creates the repo + sets `origin` in one go. No manual `git remote add`
  - The first push goes through, *but* its companion Vercel auto-deploy
    only runs if the repo was already connected. Wire `vercel git connect`
    before the first push next time (or accept the manual CLI deploy as the
    "deploy zero" event)
  - Both gates (GitHub Actions + Vercel build) run in parallel — they don't
    block each other. If a CI gate fails post-merge it doesn't roll back
    Vercel; this is the moment to add `vercel deploy --prebuilt` after CI
    if we want strict gating (future improvement)
  - End state of the demo: 17 todos closed, 7 capabilities shipped, prod
    URL alive, GitHub repo private, CI green, auto-deploy proven

## 2026-05-21 11:52 (capability `locale-switcher`)

- Why: public demo URL is international; English-first default with one-click Ukrainian
- Steps:
  1. OpenSpec propose + apply `add-locale-switcher`
  2. Pure resolver in `lib/i18n/locale.ts`; `getStrings(locale)` replaces `t = uk`
  3. Server resolves locale from cookie → Accept-Language → `en`; `<html lang>` set on SSR
  4. Header segmented EN/UK switcher writes cookie + `router.refresh()`
  5. Verified: curl default English, cookie Ukrainian, browser switch + reload persistence
  6. Archived to `openspec/specs/{shell,locale-switcher}/spec.md`
- Lessons:
  - Vitest 4.1.6 fails on this Windows setup (`runner.config` undefined during
    module eval); pinned to 3.2.4 — all 25 tests green
  - Client Components under `I18nProvider` in layout avoid prop-drilling strings
    through every page; Server Components call `getRequestI18n()` directly
  - OpenSpec CLI rejects change names starting with a digit — folder stays
    `add-locale-switcher`; branch uses dated convention `2026-05-21-add-locale-switcher`
