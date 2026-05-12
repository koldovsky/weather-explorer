<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version (Next.js 16.2) has breaking changes — APIs, conventions, and file
structure may all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` or query `context7` MCP before writing any code.
Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project: DOU Day 2026 Weather Explorer

This is the workshop demo project for "Надшвидка розробка з AI агентами для
нових проектів" (DOU Day 2026). It is the **reference implementation** of the
9-phase agentic greenfield process described in
[2026-dou-day-workshop/pages/practice/01-greenfield-process.md](../2026-dou-day-workshop/pages/practice/01-greenfield-process.md).

## Stack (pinned)

- Next.js 16.2 App Router, TypeScript strict mode
- React 19.2
- Tailwind CSS 4 (PostCSS plugin)
- shadcn/ui (base preset, neutral palette)
- Open-Meteo APIs (forecast + geocoding) — **no API keys**
- Leaflet + react-leaflet, OSM tiles + attribution (client-only)
- Recharts for temperature graphs
- Vitest for pure-function unit tests

## Project Handoff Protocol

Before any substantive change, read in this order:

1. [docs/current-state.md](docs/current-state.md) — live phase / done / next / blockers
2. [docs/workshop-journal.md](docs/workshop-journal.md) — append-only history
3. [docs/prd.md](docs/prd.md) — FR/NFR/TC/BC IDs (after Phase 3)
4. [docs/mvp-capability-plan.md](docs/mvp-capability-plan.md) — capability slicing (after Phase 5)
5. [openspec/specs/](openspec/specs/) — accepted behaviour baseline
6. [openspec/changes/](openspec/changes/) — in-flight proposals
7. [docs/adr/](docs/adr/) — architecture decisions
8. [DESIGN.md](DESIGN.md) — visual / UX rules (after Phase 4)

End every working session by updating `docs/current-state.md` and
appending to `docs/workshop-journal.md`.

## Skills & rules (auto-discovered)

- [.cursor/skills/](.cursor/skills/) — OpenSpec lifecycle skills (`opsx-*`)
- [.agents/skills/](.agents/skills/) — Vercel React best-practices,
  web-design-guidelines, vercel-composition-patterns, caveman
- [.cursor/rules/](.cursor/rules/) — project-specific Cursor rules

## MCP contract (`.cursor/mcp.json`, `.mcp.json`)

Required for full agentic workflow:

- **`context7`** — fresh framework docs (Next 16, React 19, Tailwind 4)
- **`chrome-devtools`** — real-browser verification of user flows
- **`vercel`** — provided by Cursor Vercel plugin (not in `.mcp.json`)

## Architecture (hard import boundaries)

- `app/` MAY import from `components/`, `lib/`, `hooks/`
- `components/ui/` is shadcn-generated; MAY be edited but kept thin
- `components/` (non-ui) MAY import from `lib/`, `hooks/`, `components/ui/`
- `lib/` MUST be pure: NO `next/*`, NO `react`, NO DOM. Server/client agnostic.
- `lib/weather/` owns Open-Meteo client + Zod schemas; exposes typed functions only.
- `lib/scoring/` owns `comfortScore` and other pure scoring; 100% Vitest coverage.
- Each capability lives under `app/<route>/` with a co-located `_components/` folder.

## Verification gates (run before commit)

```bash
npm run lint
npx tsc --noEmit
npm test           # vitest (added in Phase 6)
npm run build
```

Browser verify each user-visible change via `chrome-devtools` MCP and capture
the recording into `docs/qa/recordings/<capability>.<ext>`.

## OpenSpec lifecycle

Use slash commands from `.cursor/commands/`:

- `/opsx:explore` — read context, do not write code
- `/opsx:propose` — create `openspec/changes/<dated>-<slug>/` with proposal/design/tasks
- `/opsx:apply` — implement tasks one by one
- `/opsx:archive` — after validate + real-behavior proof

Branch naming: `YYYY-MM-DD-add-<capability>` (calendar-style, sortable).
One capability = one PR = one demo recording.

Validate before archive:

```bash
npx @fission-ai/openspec validate --all --strict
```

## Definition of Done (per capability)

1. `proposal.md` + `design.md` + `tasks.md` all present and validated
2. Spec deltas under `openspec/specs/<capability>/` in Given/When/Then
3. All tasks checked in `tasks.md`
4. `npm run lint && tsc --noEmit && npm test && npm run build` all green
5. Browser verification recording in `docs/qa/recordings/`
6. Row added to `docs/qa/traceability-matrix.md`
7. `docs/current-state.md` updated; `docs/workshop-journal.md` appended
8. PR body has a "Real behavior proof" section

## Privacy & cost

- No analytics, no third-party trackers
- No API keys for weather or maps (Open-Meteo + OSM)
- Geolocation only via explicit user action (`navigator.geolocation` on click)

## Workshop-specific notes

This project's **process is the deliverable**, not just the app. Every artifact
exists because the workshop teaches it. Keep it self-explanatory: an audience
member browsing the repo after the talk should reconstruct the workflow from
file structure + journal alone.
