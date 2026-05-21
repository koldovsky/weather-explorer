## 1. Pure i18n core (no Next imports)

- [x] 1.1 Add `lib/i18n/locale.ts` exporting `Locale`, `SUPPORTED_LOCALES`, `DEFAULT_LOCALE`, `isLocale`, `parseAcceptLanguage`, `resolveLocale`
- [x] 1.2 Extend `StringsTable` in `lib/i18n/uk.ts` with `compareCtaLabel`, `localeSwitcherLabel`, `localeSwitcherEnglish`, `localeSwitcherUkrainian`
- [x] 1.3 Mirror the four new keys in `lib/i18n/en.ts` (English values: "Compare cities →", "Language", "EN", "UK")
- [x] 1.4 Replace `lib/i18n/index.ts` `t = uk` re-export with `getStrings(locale: Locale): StringsTable` (re-export `Locale`, `DEFAULT_LOCALE` from `./locale`)
- [x] 1.5 Add Vitest suite `lib/i18n/locale.test.ts`: cookie wins, `Accept-Language` quality parsing, unsupported header → default, invalid cookie → default, empty inputs → default
- [x] 1.6 Add Vitest suite `lib/i18n/index.test.ts`: `getStrings("en")` and `getStrings("uk")` return objects with identical key sets, deep-equal the source modules
- [x] 1.7 Verify pure-module boundary: confirm `lib/i18n/**` has zero imports from `next/*`, `react`, or DOM globals (grep test if available, otherwise eyeball + `npx tsc --noEmit`)

## 2. App-layer wiring (Next 16 App Router)

- [x] 2.1 Update `app/layout.tsx` to be async, read `cookies()` and `headers()` from `next/headers`, call `resolveLocale({ cookie, acceptLanguage })`, and set `<html lang={locale}>` dynamically
- [x] 2.2 Wrap `<body>` with a new `I18nProvider` (Client Component) passing `locale` and `strings = getStrings(locale)`
- [x] 2.3 Create `components/i18n/I18nProvider.tsx` exporting `I18nProvider`, `useStrings()`, `useLocale()` via React Context; throw a clear error if hooks are used outside the provider
- [x] 2.4 Convert `app/page.tsx` to read strings from the provider (`useStrings()` is client-only — pass `strings` and `locale` as props from the Server Component instead, or call `getStrings(locale)` directly in this Server Component)
- [x] 2.5 Replace the literal `"Порівняти кілька міст →"` in `app/page.tsx` with `strings.compareCtaLabel`
- [x] 2.6 Update `components/shell/Header.tsx` and `components/shell/Footer.tsx` to source every visible string from the resolved `strings` (convert to Client Components or accept `strings` as a prop, whichever keeps them lean)

## 3. Locale switcher UI

- [x] 3.1 Create `components/shell/LocaleSwitcher.tsx` as a Client Component segmented control with two `<button aria-pressed>` elements, grouped by `role="group" aria-label={strings.localeSwitcherLabel}`
- [x] 3.2 On click, write the cookie via `document.cookie = "locale=...; Max-Age=31536000; Path=/; SameSite=Lax"` and append `"; Secure"` when `window.location.protocol === "https:"`
- [x] 3.3 After writing the cookie, call `router.refresh()` from `next/navigation` so the server re-renders with the new locale
- [x] 3.4 Style with existing tokens from `DESIGN.md` (`surface-1`, `hairline`, `ink`, `primary`); active button gets a filled background, inactive gets ghost background
- [x] 3.5 Mount `<LocaleSwitcher />` in `components/shell/Header.tsx` between the app name and the GitHub link
- [x] 3.6 Verify keyboard activation works for both `Enter` and `Space` (default `<button>` behaviour — confirm no `preventDefault` is added)

## 4. Documentation and conventions

- [x] 4.1 Update `docs/prd.md` `NFR-I18N-01` description to reference the cookie-driven runtime switcher and the `getStrings(locale)` resolver
- [x] 4.2 Amend `docs/prd.md` `BC-PRIVACY-03` to carve out the single `locale` preference cookie (no PII, no tracking); add a sentence to that effect
- [x] 4.3 Update `.cursor/rules/project-conventions.mdc` Language section: "English first, Ukrainian one click away" (keep the note about identifiers staying English)
- [x] 4.4 Update `AGENTS.md` if its product-description sentence mentions Ukrainian-first as the runtime default (it currently does not — confirm during apply)

## 5. Verification gates and journal

- [x] 5.1 `npm run lint` green
- [x] 5.2 `npx tsc --noEmit` green
- [x] 5.3 `npm test` green (new `lib/i18n/locale.test.ts` and `lib/i18n/index.test.ts` included)
- [x] 5.4 `npm run build` green
- [x] 5.5 Browser verify via `chrome-devtools` MCP: incognito tab, default load shows English; click UK → page swaps to Ukrainian; reload → still Ukrainian; click EN → page swaps back to English; reload → still English
- [x] 5.6 Capture the recording into `docs/qa/recordings/locale-switcher.md`
- [x] 5.7 Add a row to `docs/qa/traceability-matrix.md` linking the new requirements to the recording
- [x] 5.8 Update `docs/current-state.md` with the new capability and shipped date
- [x] 5.9 Append a dated block to `docs/workshop-journal.md`
- [x] 5.10 `npx @fission-ai/openspec validate --all --strict` green; archive the change to `openspec/changes/archive/` and update `openspec/specs/{shell,locale-switcher}/spec.md`
