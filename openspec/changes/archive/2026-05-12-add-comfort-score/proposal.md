# Proposal: comfort-score capability

## Problem

A 7-day forecast is just numbers. Users want a verdict: "is this a good
weekend for a trip?". `comfortScore` is the workshop's example of *real
logic* and gets tested first.

## Solution

Add `lib/scoring/comfort.ts` exposing a **pure function**:

```ts
comfortScore(input: ComfortInput): { value: number; rationale: string }
```

Inputs: `tempMaxC`, `tempMinC`, `precipProbability` (0-100), `windKmh`,
`weatherCode`. Output: a 0-100 score and a one-sentence rationale in
Ukrainian.

Render the score as a colored badge on every `<DayCard />` and a highlighted
"weekend average" card above the grid (Sat + Sun mean).

Add **Vitest** with `npm test`, fixtures for known days (great, average, bad),
and a smoke test for `comfortScore` over a synthetic input matrix.

## Out of scope

- Comparing scores across cities (next capability: weekend-compare)
- Personal preference weighting (UI/UX out of MVP)
- Hourly comfort score (daily only)

## References

- PRD: FR-COMFORT-01..05, NFR-DX-01
- AGENTS.md "Definition of Done" — Vitest required for pure functions
