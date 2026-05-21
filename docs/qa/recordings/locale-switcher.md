# Recording — locale-switcher

Date: 2026-05-21
Branch: `2026-05-21-add-locale-switcher`
Spec deltas: `openspec/changes/add-locale-switcher/specs/{shell,locale-switcher}/spec.md`

## Default English on first visit (SSR)

```bash
$ curl -s http://localhost:3000/ | grep -oE 'lang="[^"]+"|Weather forecast for short trips|Compare cities|City or settlement'
lang="en"
Weather forecast for short trips
Compare cities
City or settlement
```

Evidence covered:

- Supported locales and default — `<html lang="en">`, English hero copy
- Single-page shell — empty state shows English hero + footer strings
- All shell strings from strings table — compare CTA and search placeholder in English

## Cookie-persisted Ukrainian

```bash
$ curl -s -H "Cookie: locale=uk" http://localhost:3000/ | grep -oE 'lang="[^"]+"|Прогноз погоди для подорожей|Місто або населений пункт'
lang="uk"
Прогноз погоди для подорожей
Місто або населений пункт
```

Evidence covered:

- Locale resolution priority — cookie wins over default
- Cookie persists across reloads — verified in browser (see below)

## Browser flow (cursor-ide-browser MCP)

1. Open `http://localhost:3000/` — EN button pressed; hero "Weather forecast for short trips"; placeholder "City or settlement"
2. Click **UK** — page refreshes; UK pressed; hero "Прогноз погоди для подорожей"; placeholder "Місто або населений пункт"
3. Reload — still Ukrainian (cookie `locale=uk`)
4. Click **EN** — page refreshes; EN pressed; English copy restored
5. Reload — still English (cookie `locale=en`)

Evidence covered:

- Locale switcher control in the header — segmented EN/UK with `aria-pressed`
- Keyboard activation — native `<button>` (Enter/Space) with no `preventDefault`
- Strings and locale available via `I18nProvider` — Header, Footer, CitySearch, hero all update together

## Unit tests

```bash
$ npm test
✓ lib/i18n/locale.test.ts (7 tests)
✓ lib/i18n/index.test.ts (3 tests)
```

Evidence covered:

- Pure module resolver — cookie priority, Accept-Language parsing, default fallback
- `getStrings("en")` / `getStrings("uk")` key parity
