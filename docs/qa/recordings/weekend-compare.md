# Recording — weekend-compare

Date: 2026-05-12
Branch: `2026-05-12-add-weekend-compare`
Spec: `openspec/specs/weekend-compare/spec.md`

## Three cities side-by-side

```bash
$ curl -s "http://localhost:3000/compare?cities=50.45,30.52,Kyiv|49.84,24.02,Lviv|46.48,30.73,Odesa" \
  | grep -oE 'tracking-tight text-ink">(Kyiv|Lviv|Odesa)|Найкомфортніше|Температура|Погода|Днів вихідних'
tracking-tight text-ink">Kyiv
Температура
Погода
Днів вихідних
tracking-tight text-ink">Lviv
Температура
Погода
Днів вихідних
tracking-tight text-ink">Odesa
Найкомфортніше
Температура
Погода
Днів вихідних
```

Evidence:

- FR-COMPARE-01 — 3 city headings rendered server-side
- FR-COMPARE-02 — each column has Температура / Погода / Днів вихідних fields
- FR-COMPARE-03 — Odesa (highest current comfort score) carries the
  "Найкомфортніше" badge

## Malformed entry dropped

```bash
$ curl -s "http://localhost:3000/compare?cities=50.45,30.52,Kyiv|invalid|46.48,30.73,Odesa" \
  | grep -oE 'tracking-tight text-ink">(Kyiv|Lviv|Odesa)'
tracking-tight text-ink">Kyiv
tracking-tight text-ink">Odesa
```

Evidence: only 2 columns render — `invalid` segment was silently dropped.

## Empty state

```bash
$ curl -s "http://localhost:3000/compare" \
  | grep -oE '(Немає міст|Спробувати з прикладом)'
Немає міст
Спробувати з прикладом
Спробувати з прикладом
```

Evidence: empty state with the preset CTA renders for `/compare` without
parameters.

## Home page CTA

```bash
$ curl -s "http://localhost:3000/" | grep -oE '(Порівняти кілька міст|/compare\?cities)'
/compare?cities
Порівняти кілька міст
/compare?cities
```

Evidence: CTA "Порівняти кілька міст" links to `/compare?cities=...` (FR-COMPARE-04).

## Vitest

```
Test Files  3 passed (3)
     Tests  15 passed (15)
```

`lib/compare/parse-cities.test.ts` covers: 3 valid entries, cap at 3,
malformed dropped, empty/null input, out-of-range coordinates rejected.

## Verification gates

| Gate                          | Result      |
| ----------------------------- | ----------- |
| `npm run lint`                | green       |
| `npx tsc --noEmit`            | green       |
| `npm test`                    | 15/15       |
| `npm run build`               | green (`/compare` ƒ dynamic) |
| `openspec validate --strict`  | green       |
