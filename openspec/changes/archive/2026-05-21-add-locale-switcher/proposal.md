## Why

The app currently ships only Ukrainian copy (`lib/i18n/index.ts` exports
`uk` as `t`) and hard-codes `<html lang="uk">` in `app/layout.tsx`. The
workshop audience and the public demo URL are increasingly international —
recordings, slides, and conference attendees all need an English-first
landing experience. At the same time, Ukrainian is core to the project's
identity (`BC-BRAND-01`) and must stay one click away. We need to flip the
default locale to English **and** expose a visible runtime switcher so
neither audience loses access.

## What Changes

- **BREAKING**: Default UI locale changes from `uk` to `en`. First-time
  visitors with no stored preference see English copy and `<html lang="en">`.
- Add a runtime locale picker in the shell header (EN / UK segmented control)
  that persists the choice in a first-party cookie (`locale`, 1 year, lax,
  no PII).
- Server resolves the active locale per request from the cookie (with
  `Accept-Language` as a tiebreaker only when the cookie is absent) and
  threads it into a typed `I18nProvider` so Server and Client Components share
  one source of truth.
- Replace the `t = uk` re-export with a `getStrings(locale)` resolver and a
  `useStrings()` client hook. Existing call sites that read `t.heroTitle`
  migrate to `strings.heroTitle` via the provider.
- Replace the hard-coded Ukrainian string `"Порівняти кілька міст →"` in
  `app/page.tsx` with a translated key (`compareCtaLabel`).
- Update `NFR-I18N-01` to document the new cookie-driven runtime switcher
  alongside the static string tables.

## Capabilities

### New Capabilities

- `locale-switcher`: Runtime locale selection — cookie-persisted EN/UK toggle,
  server-side resolution, accessible segmented control in the header, and
  `<html lang>` synchronisation. Owns the strings resolver contract consumed
  by every other capability.

### Modified Capabilities

- `shell`: Default empty-state copy is now English; header gains a locale
  picker; `<html lang>` is dynamic (`en` by default, `uk` when selected);
  footer attribution text becomes locale-aware while attribution links stay
  unchanged.

## Impact

- **Code**:
  - `lib/i18n/index.ts` — replace `t` export with `getStrings`, `defaultLocale`,
    `Locale`, `isLocale` helpers; add resolver tests.
  - `lib/i18n/uk.ts`, `lib/i18n/en.ts` — extend `StringsTable` with
    `compareCtaLabel`, `localeSwitcherLabel`, `localeSwitcherEnglish`,
    `localeSwitcherUkrainian`; reorder so neither file silently drifts.
  - `lib/i18n/locale.ts` *(new)* — pure cookie/header parser
    `resolveLocale({ cookie, acceptLanguage })`.
  - `app/layout.tsx` — read locale on the server, render dynamic `<html lang>`,
    wrap `<body>` with `I18nProvider`.
  - `app/page.tsx` — consume strings via the provider; drop the hard-coded
    "Порівняти кілька міст →" literal.
  - `components/shell/Header.tsx`, `components/shell/Footer.tsx` — read
    strings via `useStrings()`; header mounts new `LocaleSwitcher`.
  - `components/shell/LocaleSwitcher.tsx` *(new)* — accessible segmented
    control; writes `document.cookie` and triggers `router.refresh()`.
  - `components/i18n/I18nProvider.tsx` *(new)* — Client Component context
    holding the resolved locale + strings table.
- **APIs**: none external. Adds an internal contract: every Open-Meteo wrapper
  stays locale-agnostic; only presentation layer consumes the resolver.
- **Dependencies**: zero new runtime deps. Stays inside the "no runtime i18n
  library" guardrail from `NFR-I18N-01`.
- **Tests**: new Vitest suite for `lib/i18n/locale.ts` (cookie wins,
  `Accept-Language` parsing, fallback to `en`, unknown values rejected).
- **Docs**: update `docs/prd.md` `NFR-I18N-01`; bump `docs/current-state.md`
  and append to `docs/workshop-journal.md` after archive; refresh
  `.cursor/rules/project-conventions.mdc` so "Ukrainian first" becomes
  "English first, Ukrainian one click away".
- **Verification**: `chrome-devtools` MCP recording showing default English
  load, switch to UK, reload preserves UK, switch back to EN.
