## MODIFIED Requirements

### Requirement: Single-page shell

The app SHALL render a single-page shell composed of a top header, a main
content area, and a footer. The header SHALL include the app name on the
left, the locale switcher in the middle or on the right, and the GitHub
link on the far right.

#### Scenario: Empty state on first load

- **Given** the user opens the homepage with no query parameters
- **And** the resolved locale is `en` (default)
- **When** the page loads
- **Then** the header shows the app name, the locale switcher (with EN active), and the GitHub link
- **And** the main area renders a hero `"Weather forecast for short trips"` copy
- **And** the search input is centered and prominent
- **And** the footer shows `"Data: Open-Meteo · Map: © OpenStreetMap contributors"`

#### Scenario: Empty state when the user has selected Ukrainian

- **Given** the user opens the homepage with no query parameters
- **And** the resolved locale is `uk` (via cookie or Accept-Language)
- **When** the page loads
- **Then** the header shows the app name, the locale switcher (with UK active), and the GitHub link
- **And** the main area renders a hero `"Прогноз погоди для подорожей"` copy
- **And** the footer shows `"Дані: Open-Meteo · Мапа: © OpenStreetMap contributors"`

### Requirement: DESIGN.md theme tokens

The shell MUST use the colour, typography, and spacing tokens defined in
`DESIGN.md` and surfaced via `app/globals.css`. The `<html>` element's
`lang` attribute SHALL be set to the resolved locale (`en` or `uk`) on the
first paint, not after hydration.

#### Scenario: Dark theme by default

- **Given** the user has not set a theme preference
- **When** the page renders
- **Then** the `<html>` element has the `dark` class
- **And** the canvas color is `#010102`
- **And** primary surfaces use `#0f1011`
- **And** primary accent is `#5e6ad2`

#### Scenario: html lang matches the resolved locale on first paint

- **Given** the resolved locale is `en`
- **When** the server renders the response
- **Then** the response HTML contains `<html lang="en"` before any client JavaScript runs

- **Given** the resolved locale is `uk`
- **When** the server renders the response
- **Then** the response HTML contains `<html lang="uk"` before any client JavaScript runs

## ADDED Requirements

### Requirement: All shell strings come from the strings table

Every user-visible string in the shell SHALL be sourced from the strings
table via `getStrings(locale)` or `useStrings()`, and the shell MUST NOT
contain a hard-coded natural-language literal in either Ukrainian or
English. This covers header, footer, hero copy on the empty state, the
compare CTA, and the locale switcher labels.

#### Scenario: No hard-coded natural-language literals in shell components

- **When** a developer greps `app/page.tsx`, `app/layout.tsx`, and `components/shell/**/*.tsx` for Ukrainian or English copy literals
- **Then** the only natural-language strings present are the app name in `<title>`-style metadata and brand tokens (e.g. `"GitHub"`)
- **And** the compare CTA reads its label from `strings.compareCtaLabel`
- **And** the locale switcher reads its labels from `strings.localeSwitcherLabel`, `strings.localeSwitcherEnglish`, `strings.localeSwitcherUkrainian`
