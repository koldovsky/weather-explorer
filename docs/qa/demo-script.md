# Demo script — Weather Explorer

End-to-end 5-minute walkthrough for the workshop slides. Each step says
**what to do**, **what to point at**, and **what to say**. The order matches
the dependency graph in `docs/mvp-capability-plan.md`.

## Pre-flight (off-camera, 30 s)

```bash
# fresh terminal
cd C:/Projects/dou/2026-dou-day-workshop-project
git status         # should be clean on master
npm test           # 15/15 green
npm run lint && npm run build
npm run dev        # http://localhost:3000
```

If port 3000 is busy: `taskkill //F //IM node.exe //T && npm run dev`.

## Step 1 — Empty hero (10 s)

- **Open**: `http://localhost:3000/`
- **Point at**: the animated backdrop, search input, "Порівняти кілька міст" CTA
- **Say**: "Ми починаємо з порожнього стану. Бекдроп — pure CSS, без JS,
  поважає reduced-motion. Це 0 KB до клієнтського бандлу."

## Step 2 — City search → forecast (45 s)

- **Type**: `Київ` (slow, 250 ms debounce kicks in)
- **Point at**: combobox suggestions popping in
- **Say**: "Open-Meteo geocoding, debounce 250 мс, ARIA combobox з клавіатурною
  навігацією — все згенероване агентом за один passing OpenSpec change."
- **Pick**: Київ
- **Point at**: URL change → `?lat=...&lon=...&name=Київ`; weekend summary
  card with green/amber badge; 7 day cards; sunrise/sunset; hourly chart;
  map appears above
- **Say**: "URL — це state. Поділись посиланням — побачать те саме. SSR
  робить перший пейнт миттєвим."

## Step 3 — Map click (20 s)

- **Click**: somewhere on the map (e.g., near Чернігів)
- **Point at**: URL updates with new lat/lon; marker moves; forecast and
  backdrop re-render
- **Say**: "Карта — Leaflet, OSM плитки, прикручена через `next/dynamic({
  ssr: false })`. Атрибуція OSM обов'язкова — це у договорі."

## Step 4 — Comfort score deep dive (40 s)

- **Switch to terminal**, run:
  ```bash
  npm test
  ```
- **Point at**: 15 tests green, 5 of them in `comfort.test.ts`
- **Open**: `lib/scoring/comfort.ts` in the IDE
- **Point at**: weighted bands (0.45 / 0.25 / 0.20 / 0.10), `rationaleOf`
  decision tree
- **Say**: "Це єдина частина бізнес-логіки. Pure function, юніт-тести —
  агент пише і код, і тести в одному циклі. Юніт-тест — найшвидший cycle
  для людини."

## Step 5 — Weekend compare (40 s)

- **Click** the "Порівняти кілька міст" CTA from the home page
  (or open `/compare?cities=50.45,30.52,Київ|49.84,24.02,Львів|46.48,30.73,Одеса`)
- **Point at**: 3 columns, the "Найкомфортніше" badge on the warmest city
- **Say**: "URL-as-state знову. Параметр `?cities=` — 3 міста, малформи
  тихо дропаються. Serverside `Promise.all` — три запити паралельно, кеш
  Next.js дедуплікує."
- **Edit URL** manually: change `49.84,24.02,Львів` → `invalid`
- **Point at**: now only Київ + Одеса render
- **Say**: "Парсер пропускає несхожі сегменти. Це 5 vitest-кейсів — теж
  було написано в одному циклі з кодом."

## Step 6 — Reduced motion (20 s)

- **In Chrome DevTools**: Rendering → Emulate CSS media feature
  `prefers-reduced-motion: reduce`
- **Point at**: clouds stop drifting, rain stops, gradient stays
- **Say**: "A11y — це не to-do. Це частина DoD у `AGENTS.md`."

## Step 7 — Real-behavior-proof culture (45 s)

- **Open**: `docs/qa/traceability-matrix.md`
- **Point at**: every FR ID has a spec link + proof link
- **Open**: `docs/qa/recordings/forecast.md`
- **Point at**: curl outputs of real HTTP calls — not "I tested it manually"
- **Say**: "Це core від workshop-у. Кожна PR має 'real behavior proof'
  секцію. Без неї merge не йде. Це різниця між агентом, який пише код, і
  агентом, який *доводить, що його код працює*."

## Step 8 — OpenSpec history (30 s)

- **In terminal**:
  ```bash
  ls openspec/changes/archive
  ls openspec/specs
  cat openspec/specs/weekend-compare/spec.md
  ```
- **Say**: "Кожна capability — окрема OpenSpec change. Цикл explore/
  propose/apply/archive. Після archive baseline-спека живе в `openspec/specs/`
  — це наш контракт із майбутніми агентами."

## Step 9 — Workshop journal (20 s)

- **Open**: `docs/workshop-journal.md`
- **Point at**: append-only entries per capability, "Lessons" subsections
- **Say**: "Це memory bank. Наступна сесія агента читає це замість того,
  щоб ганяти по коду. Економить токени, тримає контекст."

## Step 10 — Outro (15 s)

- **Open**: `docs/current-state.md`
- **Say**: "Phase 0-7 закриті. Phase 8 — git worktree паралельно. Phase
  9 — Vercel deploy через MCP. Все журналиться, все валідується. На цьому
  flow ми зробили 7 capabilities за одну сесію, з повними тестами і
  доказами."

## Fallback if Wi-Fi is bad

- The site renders without Open-Meteo (will show error card in forecast
  panel). The backdrop + city search input still work.
- `/compare?cities=...` with no internet → "Не вдалося отримати прогноз"
  per column. Still good for demonstrating the *shape*.
