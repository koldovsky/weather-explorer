# Forecast capability

## Purpose

When the user has selected a location, the forecast capability presents the
core product value: a 7-day forecast grid with hi/lo temperatures, weather
icons, precipitation, and wind, plus a 48-hour hourly temperature chart and
the location's local sunrise/sunset times.

## Requirements

### Requirement: Daily 7-day forecast for the active location

The app SHALL render seven day cards for the active location whenever
`?lat=` and `?lon=` are present in the URL. Each card MUST show: weekday
name, hi / lo temperature in °C, a WMO-code-based weather icon, precipitation
probability percent, and wind speed.

#### Scenario: Forecast for Kyiv

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **When** the page loads
- **Then** seven day cards are visible
- **And** the first card shows today's weekday name in Ukrainian
- **And** each card shows a weather icon, hi/lo, precipitation, and wind

### Requirement: 48-hour hourly temperature chart

The app SHALL render a temperature line chart for the next 48 hours below the
day grid.

#### Scenario: Hourly chart renders

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **When** the page loads
- **Then** an SVG line chart is rendered
- **And** the X axis spans 48 hours from now
- **And** the Y axis shows temperature in °C

### Requirement: Sunrise and sunset of the current day

The forecast panel MUST display today's sunrise and sunset times near the
hourly chart.

#### Scenario: Today's sun times visible

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **When** the page loads
- **Then** sunrise time is displayed
- **And** sunset time is displayed
- **And** both use the location's local timezone

### Requirement: Empty state when no location is set

When no `lat`/`lon` query parameters are present, the forecast area MUST NOT
render and the search-only empty state MUST remain.

#### Scenario: Empty state preserved

- **Given** the URL is `/` with no query parameters
- **When** the page loads
- **Then** no forecast cards are present
- **And** the city search input is centered (shell empty state)
