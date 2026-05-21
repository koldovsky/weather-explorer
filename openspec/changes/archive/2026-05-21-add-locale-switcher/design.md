## Context

Today the app speaks Ukrainian only:

```1:5:lib/i18n/index.ts
import { uk } from "./uk";

export const t = uk;
export type { StringsTable } from "./uk";
```

`app/layout.tsx` hard-codes `<html lang="uk">` and `app/page.tsx` mixes
`t.heroTitle` reads with a literal Ukrainian button label
("Порівняти кілька міст →"). The workshop's public URL
(https://weather-explorer-lemon.vercel.app) is shared with international
audiences, but Ukrainian must remain a first-class citizen
(`BC-BRAND-01`, `NFR-I18N-01`).

Constraints in play:

- **`NFR-I18N-01`** — strings stay centralised in `lib/i18n/{uk,en}.ts`; no
  runtime i18n library may be added in MVP. The resolver we ship must be a
  thin pure function.
- **`BC-PRIVACY-03`** — "No cookies set by the application code." A locale
  preference cookie violates this literally; we propose a narrow amendment
  carved out for one non-tracking preference cookie. See "Decisions" below.
- **`TC-PURE-01`** — `lib/` cannot import `next/*`. The locale resolver must
  be framework-free; only the layout glue lives in `app/`.
- **`TC-STACK-01`** — Next 16.2 App Router + React 19.2. Server Components
  must render the correct `<html lang>` on first paint to avoid a flash of
  wrong language (FOWL) and hydration mismatches.

## Goals / Non-Goals

**Goals:**

- English is the default locale for first-time visitors (no cookie, no
  matching `Accept-Language`).
- Visible, accessible runtime switcher (EN / UK) in the header.
- Choice persists across sessions for that browser without a backend.
- Zero flash of wrong language: SSR renders the correct strings and
  `<html lang>` on the very first response.
- No new runtime dependency; resolver and provider are < 80 LoC each and
  fully unit-testable.
- All existing user-facing strings (including the leftover compare CTA in
  `app/page.tsx`) move into the strings table.

**Non-Goals:**

- URL-based locale segments (`/en/...`, `/uk/...`). Rejected — would touch
  every route and break in-flight changes.
- Subdomain-based locales (`en.example.com`). Rejected — needs DNS, overkill
  for two languages and a workshop demo.
- A third locale or RTL languages. The resolver supports an extensible
  `Locale` union but we ship `"en"` and `"uk"` only.
- Translating Open-Meteo data (weather code descriptions, etc.). Out of scope
  — Open-Meteo returns numeric codes; our existing icon mapping in
  `lib/weather/icons.ts` stays locale-agnostic.
- A11y-grade language switching announcements via `aria-live`. Nice-to-have
  but not required; the segmented control's `aria-pressed` state is
  sufficient for AT users.

## Decisions

### Decision 1 — Default locale is `en`; resolver order is cookie → `Accept-Language` → `en`

**Why**: The cookie wins because it represents an explicit user choice on
this device. `Accept-Language` is a soft signal that we use only as a
first-visit tiebreaker so a Ukrainian browser still feels native without
needing a click. When both are absent or unknown, English is the fallback
because the demo's primary distribution channel is international.

**Alternatives considered**:

- `Accept-Language` first — rejected because users who explicitly clicked
  "EN" would silently revert when their browser is configured for UK.
- Hard default to `uk` matching today's behaviour — rejected, contradicts
  the proposal.
- Geo-IP — rejected; requires a third-party service and violates
  `BC-PRIVACY-01`.

### Decision 2 — Persist with a first-party cookie (`locale`), not `localStorage`

**Why**: The server must know the locale during SSR to render the correct
`<html lang>` and strings. `localStorage` is unreachable on the server, so
using it forces a client-side re-render that flashes the wrong language and
mismatches hydration. A cookie is sent with every request, costs ~8 bytes,
and is trivially parsed in a Server Component.

**Cookie shape**:

```
locale=en; Max-Age=31536000; Path=/; SameSite=Lax; Secure
```

- `Secure` set only in production (where `process.env.NODE_ENV === "production"`),
  omitted in local dev so it works over plain `http://localhost`.
- No `HttpOnly` because the switcher is a Client Component that writes the
  cookie via `document.cookie`. The value is non-sensitive (`"en"` or
  `"uk"`); the XSS exposure is identical to any visible UI state.
- No `Domain` attribute, so it stays scoped to the exact origin.

**Privacy carve-out**: `BC-PRIVACY-03` becomes "No cookies set by the
application code, except a single first-party `locale` preference cookie
containing only `en` or `uk` (no identifiers, no tracking)." Encoded in the
spec delta below and reflected in `docs/prd.md` during apply.

**Alternatives considered**:

- `localStorage` — rejected (FOWL + hydration mismatch).
- Encrypted Next.js session — rejected (adds a server key and complexity for
  a non-secret value).
- Query string `?lang=uk` everywhere — rejected (pollutes every URL,
  conflicts with existing `?lat&lon&name`).

### Decision 3 — Pure resolver in `lib/i18n/locale.ts`; Next glue in `app/layout.tsx`

`lib/` stays framework-free per `TC-PURE-01`. The resolver signature:

```ts
export type Locale = "en" | "uk";
export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "uk"] as const;
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | undefined): value is Locale;
export function parseAcceptLanguage(header: string | null | undefined): Locale | null;
export function resolveLocale(input: {
  cookie?: string | null;
  acceptLanguage?: string | null;
}): Locale;
```

`app/layout.tsx` reads `cookies()` and `headers()` from `next/headers`,
calls `resolveLocale`, and threads the result into `getStrings(locale)` plus
the `I18nProvider`. This keeps every Next-specific dependency at the edge.

### Decision 4 — Provider pattern for client consumers; direct `getStrings` for server consumers

Server Components (`app/page.tsx`, `components/shell/Footer.tsx` if it stays
server) accept `strings` as a prop or call `getStrings(locale)` directly.
Client Components (`LocaleSwitcher`, future interactive widgets) read from
`I18nProvider` via `useStrings()`. Both paths share the same `StringsTable`
type so TypeScript prevents drift.

```ts
"use client";
export function I18nProvider({
  locale,
  strings,
  children,
}: {
  locale: Locale;
  strings: StringsTable;
  children: ReactNode;
}): JSX.Element;

export function useStrings(): StringsTable;
export function useLocale(): Locale;
```

**Alternative considered**: a global mutable store (Zustand). Rejected —
overkill for a value that never changes within a render and is already on
the server.

### Decision 5 — Switching the locale calls `router.refresh()` after writing the cookie

The switcher is a Client Component:

1. User clicks `EN` or `UK`.
2. Component writes `document.cookie = "locale=...; Path=/; Max-Age=31536000; SameSite=Lax"`.
3. Component calls `router.refresh()` from `next/navigation` so Next re-runs
   the Server Component tree with the new cookie value. `<html lang>` and
   every translated string update in a single round trip.

**Why not** push the choice into a Server Action: an action can set cookies
server-side, but then we need a `<form>` per button and lose the snappy
optimistic feel. The cookie is non-secret, so writing it from JS is fine.

**Why not** mutate the provider's React state locally then call `refresh()`:
that creates an inconsistency window where the header shows the new
language but the rest of the tree still shows the old one until refresh
resolves. We accept a ~150 ms "no flash, just a re-render" instead.

### Decision 6 — `StringsTable` gains 4 keys; reorder both files identically

New keys:

- `compareCtaLabel` — replaces the hard-coded "Порівняти кілька міст →" in
  `app/page.tsx`.
- `localeSwitcherLabel` — group label for the segmented control
  (`aria-label`).
- `localeSwitcherEnglish` — visible label on the EN button ("EN" / "EN").
- `localeSwitcherUkrainian` — visible label on the UK button ("UK" / "UA").

The Ukrainian button label is intentionally rendered as the same glyphs in
both locales ("UK" or "УК") so the picker is recognisable when the page is
currently in the *other* language. We use ISO 639-1 codes ("EN", "UK") for
both buttons in both locales; the visible name of the language in its own
tongue is the long-form `localeSwitcherLabel` tooltip.

## Risks / Trade-offs

- **Breaking change for returning Ukrainian visitors** → Mitigation: header
  switcher is permanently visible top-right; `Accept-Language` tiebreaker
  catches the common case where their browser is configured for `uk`.
- **Cookie write fails (browser blocks all cookies)** → Mitigation:
  resolver still works (cookie just won't be present next request);
  `Accept-Language` fallback gives a reasonable default; UI shows the
  current value optimistically so the click feels responsive even if it
  doesn't survive reload.
- **TypeScript drift between `uk.ts` and `en.ts`** → Mitigation: both files
  `import type { StringsTable }` and explicitly satisfy it; CI runs
  `tsc --noEmit`. Adding a key to one without the other fails the build.
- **`router.refresh()` blanking the page briefly** → Mitigation: Next 16
  keeps the existing UI mounted during refresh; only the swapped strings
  change. Verified manually in `chrome-devtools` MCP during apply.
- **Hydration mismatch on `<html lang>`** → Mitigation: server resolves the
  locale from cookies *before* rendering; client never overrides it during
  hydration. The switcher only changes cookies + triggers a refresh, never
  mutates `<html lang>` directly.
- **Privacy guardrail amendment** → Mitigation: the carve-out is explicit
  and minimal (one cookie, two possible values, no identifier). The PRD
  delta is reviewed alongside the spec delta in the same PR.

## Migration Plan

1. Land the resolver, provider, and English-default behaviour together. No
   feature flag — the change is small and the switcher mitigates surprise.
2. After deploy, returning users see English on next visit unless their
   browser advertises `uk` in `Accept-Language` (then they stay on UK
   automatically). One click on the header switcher pins their choice.
3. Rollback path: revert the PR. Old `locale` cookies remaining in browsers
   are harmless — the reverted resolver ignores them.
4. Update `docs/prd.md` to amend `BC-PRIVACY-03` and refresh `NFR-I18N-01`
   in the same PR.

## Open Questions

- Should we emit `<meta http-equiv="content-language" content="...">` for
  legacy crawlers in addition to `<html lang>`? Lean **yes**, cheap and
  harmless; decided during apply.
- Should we add `<link rel="alternate" hreflang="...">` tags? **No for MVP**
  — both locales live at the same URL, so the canonical answer is "same
  page". Reconsider if we ever introduce path-based locales.
- Should the switcher be a `<select>` for mobile? **No** — two options
  fit comfortably as a segmented control at every breakpoint defined in
  `DESIGN.md`.
