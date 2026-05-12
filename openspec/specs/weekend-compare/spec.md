# Weekend-compare capability

## Purpose

When planning a trip, users compare candidate destinations side-by-side. The
weekend-compare capability renders up to 3 city columns at `/compare`, each
showing the weekend comfort score, temperature range, dominant weather kind,
and rationale. The column with the best comfort score gets a "Найкомфортніше"
badge.

## Requirements

### Requirement: /compare renders up to 3 columns from URL

The app SHALL accept a `?cities=lat,lon,name|lat,lon,name|...` parameter on
`/compare` and render one column per parseable entry, up to a maximum of 3.

#### Scenario: Three cities

- **Given** the URL is `/compare?cities=50.45,30.52,Київ|49.84,24.02,Львів|46.48,30.73,Одеса`
- **When** the page loads
- **Then** three columns are rendered
- **And** each column shows the city name as a heading

#### Scenario: Malformed entry dropped

- **Given** the URL is `/compare?cities=50.45,30.52,Київ|invalid|46.48,30.73,Одеса`
- **When** the page loads
- **Then** exactly two columns render: Київ and Одеса

#### Scenario: No valid entries

- **Given** the URL is `/compare?cities=invalid`
- **When** the page loads
- **Then** an empty state message is shown
- **And** a link offers a preset (Київ, Львів, Одеса)

### Requirement: Weekend summary per column

Each column MUST show: city name, weekend comfort score, weekend
temperature range, dominant weather kind label, and a one-line rationale.

#### Scenario: Column content

- **Given** the column for Київ
- **When** the column renders
- **Then** the comfort score (0..100) is shown
- **And** the weekend temperature range (e.g., "12° / 22°") is shown
- **And** the dominant weather label (e.g., "Хмарно") is shown

### Requirement: Best-pick badge

The column with the highest weekend comfort score MUST display a
"Найкомфортніше" badge.

#### Scenario: Best pick highlighted

- **Given** the URL renders three columns with comfort scores 65, 78, 62
- **When** the page renders
- **Then** the column with score 78 has a "Найкомфортніше" badge
- **And** no other column has that badge

### Requirement: Home page CTA to /compare

The home page MUST include a link to `/compare` with a preset query for
Київ, Львів, and Одеса when no location is active.

#### Scenario: Home CTA present

- **Given** the URL is `/`
- **When** the page renders
- **Then** a link "Порівняти кілька міст" appears
- **And** the link's `href` includes `/compare?cities=`
