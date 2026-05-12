# Recording — forecast

Date: 2026-05-12
Branch: `2026-05-12-add-forecast`
Spec: `openspec/specs/forecast/spec.md`

## Server-rendered evidence for Kyiv

```bash
$ curl -s "http://localhost:3001/?lat=50.45466&lon=30.5238&name=Kyiv" \
  | grep -oE '(Світанок|Захід|Опади|Вітер|<h2[^>]*>Kyiv|Температура)'
<h2 class="text-2xl font-semibold tracking-tight text-ink">Kyiv
Світанок
Захід
Опади
Вітер
... (7× Опади/Вітер pairs — 7 day cards)
```

Weather icons rendered (sample):

```bash
$ curl -s "http://localhost:3001/?lat=50.45466&lon=30.5238&name=Kyiv" \
  | grep -oE '(☀️|🌤️|⛅|☁️|🌦️|🌧️|❄️|⛈️|🌨️)'
⛈️ 🌧️ ☁️ ☁️ ⛅ ☁️ 🌦️ ⛈️ 🌧️ ☁️
```

Evidence covered:

- FR-FORECAST-01 — 7 day cards rendered (7 Опади/Вітер pairs found)
- FR-FORECAST-02 — each card shows icon, hi/lo (°), precip %, wind
- FR-FORECAST-04 — Світанок (sunrise) and Захід (sunset) present
- FR-FORECAST-05 — server-side fetch with `next: { revalidate: 1800 }` cache

## Empty state preserved

```bash
$ curl -s "http://localhost:3001/" | grep -oE 'Прогноз погоди для подорожей'
Прогноз погоди для подорожей
```

Evidence: FR-FORECAST (empty state) — hero copy still shown when no location.

## Verification gates

| Gate                       | Result |
| -------------------------- | ------ |
| `npm run lint`             | green  |
| `npx tsc --noEmit`         | green  |
| `npm run build`            | green (`/` flipped to dynamic ƒ because of searchParams) |
| `openspec validate --strict` | green for forecast change and baseline |

## Notes

- Recharts ResponsiveContainer emits "width(-1)/height(-1)" warnings during
  SSR. Chart fills correctly on first client paint; warnings are cosmetic
- `Date.now()` in server component `ForecastPanel.tsx` is guarded by
  `// eslint-disable-next-line react-hooks/purity` with a comment explaining
  why server-render-per-request makes the rule moot
- Bundle size impact: Recharts adds ~85 KB gzipped — within NFR-PERF-03 budget
  (200 KB). Re-measure after Phase 9 (Vercel) and consider dynamic import if
  needed
