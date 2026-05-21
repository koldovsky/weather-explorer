# locale-switcher Specification

## Purpose
TBD - created by archiving change add-locale-switcher. Update Purpose after archive.
## Requirements
### Requirement: Supported locales and default

The system SHALL support exactly two UI locales — `en` (English) and `uk`
(Ukrainian) — exposed as a `Locale` union type, and SHALL default to `en`
when no other signal is available.

#### Scenario: First visit with no cookie and no Accept-Language

- **Given** a new visitor opens the homepage
- **And** the request carries no `locale` cookie
- **And** the request carries no `Accept-Language` header
- **When** the page renders
- **Then** the resolved locale is `en`
- **And** the `<html>` element has `lang="en"`
- **And** the visible hero copy is the English string from `lib/i18n/en.ts`

#### Scenario: Invalid cookie value falls back to default

- **Given** a request whose `locale` cookie value is not in `{ "en", "uk" }`
- **When** the server resolves the locale
- **Then** the resolved locale is `en`
- **And** the rendered page shows English copy

### Requirement: Locale resolution priority

The server SHALL resolve the active locale per request using the order:
(1) the `locale` cookie if its value is a supported locale; otherwise
(2) the first supported locale found in the `Accept-Language` header by
descending quality value; otherwise (3) the default locale `en`.

#### Scenario: Cookie wins over Accept-Language

- **Given** a request with `Cookie: locale=uk`
- **And** an `Accept-Language` header that prefers `en`
- **When** the server resolves the locale
- **Then** the resolved locale is `uk`

#### Scenario: Accept-Language tiebreaker when cookie is absent

- **Given** a request with no `locale` cookie
- **And** an `Accept-Language` header of `uk-UA,uk;q=0.9,en;q=0.5`
- **When** the server resolves the locale
- **Then** the resolved locale is `uk`

#### Scenario: Unsupported Accept-Language falls back to default

- **Given** a request with no `locale` cookie
- **And** an `Accept-Language` header of `de,fr;q=0.8`
- **When** the server resolves the locale
- **Then** the resolved locale is `en`

### Requirement: Strings table resolver is pure and framework-free

The module `lib/i18n/locale.ts` SHALL export `Locale`, `DEFAULT_LOCALE`,
`SUPPORTED_LOCALES`, `isLocale`, `parseAcceptLanguage`, and `resolveLocale`,
and MUST NOT import from `next/*`, `react`, or any DOM global.
The module `lib/i18n/index.ts` SHALL export `getStrings(locale: Locale):
StringsTable` and MUST continue to satisfy `TC-PURE-01`.

#### Scenario: Pure module passes the import boundary check

- **When** a Vitest suite imports `lib/i18n/locale.ts` and `lib/i18n/index.ts`
- **Then** no import of `next/*`, `react`, `next/headers`, or DOM globals is resolved
- **And** `getStrings("en").appName` equals `"Weather Explorer"`
- **And** `getStrings("uk").appName` equals `"Weather Explorer"`

### Requirement: Locale switcher control in the header

The shell header SHALL render a visible, keyboard-operable segmented
control with two options — English and Ukrainian — that reflects the
currently active locale and lets the user switch.

#### Scenario: Currently active locale is visually marked

- **Given** the resolved locale is `en`
- **When** the header renders
- **Then** the EN button has `aria-pressed="true"`
- **And** the UK button has `aria-pressed="false"`
- **And** the group has an `aria-label` derived from `localeSwitcherLabel`

#### Scenario: Keyboard activation switches the locale

- **Given** the resolved locale is `en`
- **And** the focus is on the UK button
- **When** the user presses `Enter` or `Space`
- **Then** the client writes `locale=uk` to the cookie
- **And** the client calls `router.refresh()` so the server re-renders with `uk`
- **And** after refresh the UK button has `aria-pressed="true"`
- **And** the `<html>` element has `lang="uk"`

### Requirement: Locale preference is persisted in a first-party cookie

When the user switches locale, the client SHALL write a first-party cookie
named `locale` with one of the values `en` or `uk`, `Max-Age=31536000`,
`Path=/`, `SameSite=Lax`, and `Secure` in production; the cookie MUST NOT
contain any personal identifier, fingerprint, or tracking value.

#### Scenario: Cookie attributes in production

- **Given** the application is served over HTTPS
- **When** the user selects UK in the switcher
- **Then** the cookie string written by the client is
  `locale=uk; Max-Age=31536000; Path=/; SameSite=Lax; Secure`

#### Scenario: Cookie attributes in local development

- **Given** the application is served over `http://localhost`
- **When** the user selects UK in the switcher
- **Then** the cookie string written by the client is
  `locale=uk; Max-Age=31536000; Path=/; SameSite=Lax`
- **And** the `Secure` attribute is omitted

#### Scenario: Cookie persists across reloads

- **Given** the user has selected UK and the cookie was set
- **When** the user reloads the page
- **Then** the resolved locale is `uk`
- **And** the page renders Ukrainian copy on the first paint with no flash of English

### Requirement: Strings and locale are available to client and server consumers

A Client Component `I18nProvider` SHALL receive the resolved `locale` and
`strings` table from the root layout and SHALL expose them via `useStrings()`
and `useLocale()` hooks. Server Components MAY call `getStrings(locale)`
directly with the same resolver result.

#### Scenario: useStrings returns the same table the server resolved

- **Given** the server resolved locale `uk`
- **When** a Client Component calls `useStrings()`
- **Then** the returned object equals `getStrings("uk")` by deep equality

#### Scenario: useLocale exposes the active locale

- **Given** the server resolved locale `en`
- **When** a Client Component calls `useLocale()`
- **Then** the returned value is `"en"`

