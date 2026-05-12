# Tasks — comfort-score

- [x] Branch `2026-05-12-add-comfort-score`
- [x] Install Vitest dev deps
- [x] Proposal + design.md + spec.md
- [x] Add `vitest.config.ts`
- [x] Add `test` script to package.json
- [x] Create `lib/scoring/comfort.ts` with `comfortScore()` pure function
- [x] Create `lib/scoring/comfort.test.ts` covering: warm sunny, cold rainy, windy, edge cases (0, 100 inputs)
- [x] Add badge to `DayCard.tsx`
- [x] Add `WeekendSummary.tsx` (Sat+Sun avg) and render it in `ForecastPanel`
- [x] Lint, typecheck, build, **`npm test`** green
- [x] `openspec validate --all --strict` green
- [x] Browser-style verify: curl `/?lat=...` shows weekend score badge
- [x] Recording in `docs/qa/recordings/comfort-score.md`
- [x] Traceability rows for FR-COMFORT-*
- [x] Archive: baseline `openspec/specs/comfort-score/spec.md`
