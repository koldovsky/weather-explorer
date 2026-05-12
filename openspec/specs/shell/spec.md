# Shell capability

## Purpose

The shell renders the single-page surface that hosts every capability: a top
header, a main content area, and a footer. It establishes layout, theming,
typography, and required attribution. Without the shell, no other capability
has a place to live.

## Requirements

### Requirement: Single-page shell

The app SHALL render a single-page shell composed of a top header, a main
content area, and a footer.

#### Scenario: Empty state on first load

- **Given** the user opens the homepage with no query parameters
- **When** the page loads
- **Then** the header shows the app name and the GitHub link
- **And** the main area renders a hero "Прогноз погоди для подорожей" copy
- **And** the search input is centered and prominent
- **And** the footer shows "Дані: Open-Meteo · Мапа: © OpenStreetMap contributors"

### Requirement: Responsive layout

The shell MUST adapt to viewport width: single column on mobile, centered
constrained width on desktop.

#### Scenario: Mobile viewport

- **Given** the viewport width is ≤ 768 px
- **When** the page renders
- **Then** content is single-column with horizontal padding of 16 px
- **And** the search input occupies full width

#### Scenario: Desktop viewport

- **Given** the viewport width is ≥ 1280 px
- **When** the page renders
- **Then** content is centered with max-width 1100 px
- **And** the search input is bounded to ~520 px and centered

### Requirement: DESIGN.md theme tokens

The shell MUST use the colour, typography, and spacing tokens defined in
`DESIGN.md` and surfaced via `app/globals.css`.

#### Scenario: Dark theme by default

- **Given** the user has not set a theme preference
- **When** the page renders
- **Then** the `<html>` element has the `dark` class
- **And** the canvas color is `#010102`
- **And** primary surfaces use `#0f1011`
- **And** primary accent is `#5e6ad2`

### Requirement: Footer attribution

The footer MUST credit Open-Meteo and OpenStreetMap with hyperlinks as
required by their respective terms.

#### Scenario: Attribution links

- **Given** the page is rendered
- **When** the user scrolls to the bottom
- **Then** the footer includes a link to https://open-meteo.com/
- **And** the footer includes a link to https://www.openstreetmap.org/copyright
