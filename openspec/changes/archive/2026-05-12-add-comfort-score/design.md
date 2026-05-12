# Design — comfort-score

## Scoring model

The score combines four weighted bands. Each band returns 0-100; the final
score is a weighted average rounded to integer.

| Band             | Weight | Notes                                                              |
| ---------------- | ------ | ------------------------------------------------------------------ |
| Temperature feel | 0.45   | Bell curve peaked at 20 °C, falls off below 5 °C and above 30 °C   |
| Precipitation    | 0.25   | `100 - precipProbability`, capped to [0..100]                     |
| Wind             | 0.20   | 100 for ≤ 15 km/h; linear drop to 0 at ≥ 50 km/h                  |
| Weather kind     | 0.10   | Lookup table by `WeatherKind`: clear=100, partly=85, cloudy=70, ...|

The temperature band uses the daily *high* but penalises a very cold *low*:
`band = 0.7 * scoreFromHigh + 0.3 * scoreFromLow`.

## Rationale phrase

The rationale is computed from a small decision tree, not a free-form
generator (deterministic = testable):

- score ≥ 70 → "Тепло, сухо, спокійний вітер" (or variants by dominant band)
- 40–69 → "Загалом нормально" with a "but"
- < 40 → leading negative band, e.g. "Холодно й вітряно"

Max length 80 chars. No emojis. UA-only in MVP.

## File layout

```
lib/scoring/comfort.ts            pure scoring function
lib/scoring/comfort.test.ts       Vitest co-located
lib/scoring/__fixtures__/*.json   (optional) sample daily inputs
vitest.config.ts                  minimal config
```

## Display

`components/forecast/DayCard.tsx`: add a small badge top-right (after icon)
with the score and color (green ≥ 70, yellow 40-69, red < 40).
`components/forecast/WeekendSummary.tsx`: pull Sat + Sun from `daily.time`,
average their scores, render as a wide highlight card above the grid.

## Trade-offs

- **Bell curve vs piecewise linear** — bell curve is smooth, piecewise is
  testable to the boundary. Chose piecewise with explicit constants
- **Hard-coded weights vs config file** — hard-coded for clarity; if users
  want personalisation it becomes a follow-up capability with UI
- **Rationale generation: template vs LLM** — template is deterministic,
  cheap, testable. LLM would be silly for a workshop demo

## Risks

- Comfort is subjective. Score may feel "wrong" for some climates. Mitigation:
  display rationale + raw numbers; users can interpret themselves
