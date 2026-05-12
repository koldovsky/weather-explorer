# Map capability

## Purpose

The map renders the active location visually so users can confirm "yes, this
is the right Київ". It also offers a secondary input channel — clicking on
the map picks that location and re-runs the forecast.

## Requirements

### Requirement: Interactive OSM-tiled map

The app SHALL render a Leaflet map with OpenStreetMap raster tiles whenever
the URL has `?lat=` and `?lon=` parameters. The map MUST be bounded to a
500×280 viewport and centered on the active location.

#### Scenario: Map renders for an active location

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **When** the page loads in a browser
- **Then** a Leaflet `MapContainer` is in the DOM
- **And** the active city marker is shown at `(50.45466, 30.5238)`
- **And** OSM tiles are loaded from `https://tile.openstreetmap.org/`

### Requirement: Required OSM attribution

The map MUST include an OpenStreetMap attribution control as required by the
Tile Usage Policy.

#### Scenario: Attribution control visible

- **Given** the map is rendered
- **When** the user looks at the bottom-right of the map
- **Then** an attribution chip shows "© OpenStreetMap contributors"
- **And** the chip links to https://www.openstreetmap.org/copyright

### Requirement: Click selects a new location

Clicking on the map MUST update the URL to a new `?lat=&lon=&name=` reflecting
the clicked coordinates, causing the forecast and map marker to refresh.

#### Scenario: Click on map

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **When** the user clicks on the map at approximate coordinates `(51, 33)`
- **Then** the URL updates to a new `?lat=...&lon=...&name=...` with the
  clicked coordinates rounded to 5 decimals
- **And** the marker repositions to the clicked point

### Requirement: Client-only render with skeleton SSR placeholder

The map MUST render only on the client and the server-rendered HTML MUST
contain a placeholder of matching size to avoid layout shift.

#### Scenario: SSR placeholder

- **Given** the URL is `/?lat=50.45466&lon=30.5238&name=Київ`
- **When** the page is fetched via `curl` (no JS executed)
- **Then** the response contains a `<div>` with `h-[280px]` and `animate-pulse`
  classes
- **And** no Leaflet library code is in the SSR HTML
