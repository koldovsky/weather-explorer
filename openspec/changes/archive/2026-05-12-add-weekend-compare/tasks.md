# Tasks — weekend-compare

- [x] Branch `2026-05-12-add-weekend-compare`
- [x] Proposal + design.md + spec.md
- [x] `lib/compare/parse-cities.ts` pure parser + Vitest tests
- [x] `lib/compare/summarize-weekend.ts` pure: weekend score, temp range, dominant kind
- [x] `app/compare/page.tsx` server route, reads `?cities=` and fetches in parallel
- [x] `components/compare/CompareGrid.tsx`, `CompareColumn.tsx`, `CompareEmpty.tsx`
- [x] Home CTA linking to `/compare?cities=...` (Київ|Львів|Одеса preset)
- [x] Lint, typecheck, tests, build green
- [x] SSR verify via curl: `/compare?cities=...` shows 3 columns + "Найкомфортніше"
- [x] `openspec validate --all --strict` green
- [x] Recording in `docs/qa/recordings/weekend-compare.md`
- [x] Traceability rows for FR-COMPARE-*
- [x] Baseline spec + archive change
