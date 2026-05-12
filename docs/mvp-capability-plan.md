# MVP Capability Plan

Each capability is **one** OpenSpec change, **one** branch, **one** PR, **one**
demo recording. The order below is the recommended ship order based on the
dependency graph; siblings under the same dependency level can be built in
parallel git worktrees (Phase 8).

## Dependency graph

```mermaid
flowchart LR
  Shell["1. shell<br/>FR-SHELL-*"]
  Search["2. city-search<br/>FR-SEARCH-*"]
  Forecast["3. forecast<br/>FR-FORECAST-*"]
  Map["4. map<br/>FR-MAP-*"]
  Comfort["5. comfort-score<br/>FR-COMFORT-*"]
  Anim["6. animated-bg<br/>FR-ANIM-*"]
  Compare["7. weekend-compare (opt)<br/>FR-COMPARE-*"]

  Shell --> Search
  Search --> Forecast
  Shell --> Map
  Forecast --> Comfort
  Forecast --> Anim
  Map -.-> Compare
  Forecast --> Compare
  Comfort --> Compare
```

Solid arrows = hard dependency. Dotted = useful but not blocking.

## Capability table

| # | Capability        | Why ship it                                                                 | Depends on        | DoD (high level)                                                                                                  | Parallelisable with |
| - | ----------------- | --------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------- |
| 1 | `shell`           | Skeleton page, header, content area, theming. Nothing else renders without it | (none)            | FR-SHELL-01..03; Lighthouse a11y ≥ 95 on empty state                                                              | (none)              |
| 2 | `city-search`     | The single entry point for user intent — choose where                       | `shell`           | FR-SEARCH-01..05; suggestions debounced; URL reflects selection; "nothing found" inline                           | `map`               |
| 3 | `forecast`        | Core product value — 7-day forecast cards + hourly chart                    | `city-search`     | FR-FORECAST-01..05; Recharts chart for 48 h; sunrise/sunset; in-memory cache per location                         | `map`               |
| 4 | `map`             | Visual context for the chosen city; secondary input via click               | `shell`           | FR-MAP-01..05; client-only render; OSM attribution; click → forecast updates                                      | `forecast`          |
| 5 | `comfort-score`   | The one piece of *real logic* — pure function + tests                       | `forecast`        | FR-COMFORT-01..05; `comfortScore` 100% Vitest; weekend score badge in grid                                        | `animated-bg`       |
| 6 | `animated-bg`     | Visual polish that makes the demo memorable                                 | `forecast`        | FR-ANIM-01..04; `prefers-reduced-motion` honoured; pointer-events disabled                                        | `comfort-score`     |
| 7 | `weekend-compare` | (Optional) up-level: side-by-side weekend table for 2-3 cities             | `forecast`, `comfort-score`, `map` (soft) | FR-COMPARE-01..03; chip row of pinned cities; sticky column headers                                               | (last)              |

## Recommended sessions

| Session | Build                                                            | Why                                                                                            |
| ------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| A       | `shell` + `city-search`                                          | Get the entry path working end-to-end; nothing else makes sense without it                     |
| B       | `forecast` + `map` (in two parallel worktrees)                   | First demo of Phase 8 parallelism; both branch off Session A and don't touch each other        |
| C       | `comfort-score` + `animated-bg` (parallel)                       | The "polish + logic" session; pure function on one side, visual layer on the other             |
| D (opt) | `weekend-compare`                                                | Last; ties everything together. Drop if running out of time — MVP is complete after Session C  |

## Naming convention

OpenSpec change folders:

```
openspec/changes/YYYY-MM-DD-add-<capability>/
  proposal.md
  design.md
  tasks.md
  specs/<capability>/spec.md
```

Branches: `YYYY-MM-DD-add-<capability>` (Calendar-style, sortable, audit-friendly).

PR titles: `feat(<capability>): one-liner summary` — `<capability>` matches the
folder slug.

## Out-of-scope reminder (cross-reference to PRD)

We do not ship these, regardless of time available:

- Auth, accounts, server-side persistence
- Marine / aviation / agricultural weather variables
- Native mobile, push, scheduled jobs
- Multi-language UI (UA-first, EN labels only)
- Historical climate analysis

## Stop conditions

If at any point during a capability:

- Validation gate fails three times in a row → stop, write a "Blockers" entry
  in `docs/current-state.md`, ask the human
- Capability bloats past two commits without merging → split into smaller change
- Behavior diverges from PRD ID → either update PRD (with rationale in journal)
  or shrink the capability to match. Never both ship and "forget" the divergence
