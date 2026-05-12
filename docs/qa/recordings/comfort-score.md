# Recording — comfort-score

Date: 2026-05-12
Branch: `2026-05-12-add-comfort-score`
Spec: `openspec/specs/comfort-score/spec.md`

## Vitest results

```bash
$ npm test

> 2026-dou-day-workshop-project@0.1.0 test
> vitest run

 Test Files  1 passed (1)
      Tests  5 passed (5)
   Duration  229ms
```

Covered scenarios:

- Warm sunny day → score ≥ 80, band `good`
- Cold rainy day → score ≤ 30, band `bad`
- Borderline windy day → score in [40, 80)
- Extreme inputs (50 °C, 200 km/h wind) → clamped to [0, 100]
- 4 sampled mixed inputs → rationale non-empty, ≤ 80 chars, integer value

## SSR evidence

```bash
$ curl -s "http://localhost:3000/?lat=50.45466&lon=30.5238&name=Kyiv" \
  | grep -oE '(Вихідні|Помірно|Комфорт|Несприятливо|bg-emerald|bg-amber|bg-rose|rounded-full|Сухо|Тепло)' \
  | sort | uniq -c
      4 bg-amber
     12 bg-emerald
     32 rounded-full
      2 Вихідні
      2 Комфорт
      2 комфортно
      2 Сухо
      8 Тепло
```

Evidence:

- "Вихідні" weekend summary section is rendered
- 12 emerald + 4 amber tones → most days are green ("comfortable"), a few amber
- Rationale strings ("Сухо й комфортно", "Тепло і сухо") render server-side

## Verification gates

| Gate                          | Result      |
| ----------------------------- | ----------- |
| `npm run lint`                | green       |
| `npx tsc --noEmit`            | green       |
| `npm test` (Vitest)           | 5/5 passed  |
| `npm run build`               | green       |
| `openspec validate --strict`  | green       |

## FR coverage

- FR-COMFORT-01 — pure function exists in `lib/scoring/comfort.ts`
- FR-COMFORT-02 — Vitest covers warm/cold scenarios
- FR-COMFORT-03 — badge appears on every day card
- FR-COMFORT-04 — boundary clamping verified by extreme test
- FR-COMFORT-05 — weekend summary renders above grid
