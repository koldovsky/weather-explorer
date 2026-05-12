# City search capability

## Purpose

The city search input is the single entry point into the product: the user
types where they are going, and every downstream capability (forecast, map,
comfort score) keys off the resulting location. It calls Open-Meteo geocoding
without API keys, debounces input, and reflects the active location in the URL.

## Requirements

### Requirement: Debounced free-form city search

The app SHALL provide a single text input that, after 250 ms of idle typing,
queries Open-Meteo geocoding and renders up to 10 suggestions.

#### Scenario: Typing a known city name

- **Given** the user is on the homepage
- **When** the user types "Київ" into the search input and waits 250 ms
- **Then** a suggestion list appears with at least one entry containing "Київ"
- **And** each entry shows: city name, admin region (if present), country

#### Scenario: Debounce avoids per-keystroke calls

- **Given** the user is on the homepage
- **When** the user types "Kyiv" continuously over 200 ms
- **Then** no network call is dispatched until input idles for 250 ms

#### Scenario: Nothing found

- **Given** the user is on the homepage
- **When** the user types "asdfqwert" and waits 250 ms
- **Then** the geocoding API responds with an empty list
- **And** the suggestion area shows "Нічого не знайдено" inline (no toast)

### Requirement: Suggestion selection updates URL

Selecting a suggestion MUST update the URL query string to
`?lat=&lon=&name=` and close the suggestion list.

#### Scenario: Click selection

- **Given** suggestions are displayed
- **When** the user clicks a suggestion for "Lviv, Ukraine"
- **Then** the URL is updated to `?lat=49.83826&lon=24.02324&name=Lviv`
- **And** the suggestion list closes
- **And** the search input shows the selected city name

#### Scenario: Keyboard selection

- **Given** suggestions are displayed and one is highlighted via ArrowDown
- **When** the user presses Enter
- **Then** that suggestion becomes the active location (as in "Click selection")

#### Scenario: Escape closes suggestions

- **Given** suggestions are displayed
- **When** the user presses Escape
- **Then** the suggestion list is hidden
- **And** the input retains focus and current text

### Requirement: Graceful network errors

When the geocoding API is unreachable or returns 4xx/5xx, the UI MUST show the
empty / error state inline and remain interactive.

#### Scenario: Network failure

- **Given** the user is on the homepage with no network connectivity
- **When** the user types "Київ" and waits 250 ms
- **Then** the suggestion area shows "Нічого не знайдено" or "Помилка мережі"
- **And** the application remains interactive

### Requirement: Deduplicated suggestions

The suggestion list MUST contain at most one entry per
`(name, country_code, admin1)` triple, keeping the highest-population entry
when duplicates exist.

#### Scenario: Duplicate suggestions

- **Given** the geocoding response contains two entries with the same
  `(name, country_code, admin1)`
- **When** the suggestion list renders
- **Then** only the highest-population entry is displayed
