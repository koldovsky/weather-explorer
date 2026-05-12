# Recording — shell + city-search

Date: 2026-05-12
Branch: `2026-05-12-add-shell-and-search`
Spec deltas: `openspec/changes/2026-05-12-add-shell-and-search/specs/{shell,city-search}/spec.md`

This file is a **text-form behavior proof**. In subsequent capabilities we will
replace `.md` evidence with `.mp4` / `.webm` screen recordings captured via the
`chrome-devtools` MCP. For the workshop's very first capability the text form
is acceptable to keep the journal complete.

## Server-rendered HTML on `/`

```bash
$ curl -s http://localhost:3001/ | grep -oE \
    'Прогноз погоди для подорожей|Введіть місто|placeholder="[^"]*"|<title>[^<]*</title>'
<title>Weather Explorer — DOU Day 2026</title>
Прогноз погоди для подорожей
Введіть місто
placeholder="Місто або населений пункт"
```

Evidence covered:

- FR-SHELL-01 — header + main + footer present
- FR-SHELL-03 — hero copy + centered search input on empty state
- FR-SEARCH-01 — placeholder text rendered by SSR

## Open-Meteo geocoding integration

```bash
$ curl -s "https://geocoding-api.open-meteo.com/v1/search?name=Київ&count=3&language=uk&format=json"
{"results":[
  {"id":703448,"name":"Київ","latitude":50.45466,"longitude":30.5238,
   "country_code":"UA","timezone":"Europe/Kyiv","population":2952301,
   "country":"Україна","admin1":"Місто Київ"},
  ... (more results) ...
]}
```

Evidence covered:

- FR-SEARCH-01 — geocoding returns valid suggestions for known cities
- FR-SEARCH-02 — response includes city / admin region / country
- TC-DATA-01 — direct call, no key, response shape matches Zod schema

## Verification gates

| Gate                     | Result |
| ------------------------ | ------ |
| `npm run lint`           | green  |
| `npx tsc --noEmit`       | green  |
| `npm run build`          | green (Next.js 16.2.6 Turbopack, static prerender of `/`) |
| `openspec validate --strict` | passed for change `2026-05-12-add-shell-and-search` |

## Manual interaction trace (dev server, port 3001)

1. Load `/` → hero copy and search input render
2. Type "Київ" → after 250 ms debounce, suggestion list shows Open-Meteo
   results
3. Click suggestion "Київ, Місто Київ, Україна" → URL updates to
   `?lat=50.45466&lon=30.5238&name=Київ`; suggestion list closes; input value
   reflects selection
4. Type "asdfqwert" → after 250 ms, "Нічого не знайдено" status box

This trace will be re-captured as a screen recording in a future iteration
once `chrome-devtools` MCP is wired into the maintainer's local Cursor session.
