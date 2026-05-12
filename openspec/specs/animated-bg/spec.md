# Animated-bg capability

## Purpose

The animated backdrop reflects the active weather kind and the local
day/night state. It is the "this app feels alive" moment: a soft sun for a
clear day, drifting clouds for cloudy, rain streaks for rain. It is pure CSS,
SSR-rendered, and respects reduced-motion preferences.

## Requirements

### Requirement: Backdrop reflects current weather kind

The app SHALL render a decorative full-viewport background whose theme is
chosen from the current hour's weather kind and the day/night state.

#### Scenario: Clear day backdrop for Kyiv at noon

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **And** the current hour weather code is `0` (clear) and it is daytime
- **When** the page is rendered
- **Then** the backdrop element has `data-kind="clear-day"`
- **And** the background gradient is the warm "clear-day" gradient

#### Scenario: Rain at night

- **Given** the active location's current weather kind is "rain" and `isNight`
- **When** the page is rendered
- **Then** the backdrop has `data-kind="rain"` and `data-night="true"`

### Requirement: Reduced motion disables animation

The backdrop MUST respect `prefers-reduced-motion: reduce` by stopping all
CSS animations while keeping the static gradient.

#### Scenario: Reduced motion

- **Given** the user's OS reports `prefers-reduced-motion: reduce`
- **When** the page is rendered
- **Then** no `animation` property is active on backdrop layers
- **And** the static gradient is still visible

### Requirement: Backdrop is decorative (a11y)

The backdrop MUST be marked as decorative and MUST NOT capture focus or
contribute to accessible name calculation.

#### Scenario: aria-hidden

- **Given** the backdrop renders
- **When** the DOM is inspected
- **Then** the backdrop element has `aria-hidden="true"`
- **And** it has `tabIndex={-1}` or is not a focusable element

### Requirement: Default hero backdrop when no location is set

The empty hero state MUST render a soft default backdrop ("partly-cloudy" at
the system-time day/night state) so the page never feels blank.

#### Scenario: Empty home state

- **Given** the URL is `/` with no query parameters
- **When** the page renders
- **Then** a backdrop with `data-kind="partly-cloudy"` (or similar default)
  is rendered
