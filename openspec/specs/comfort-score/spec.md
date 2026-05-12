# Comfort-score capability

## Purpose

The comfort-score capability turns the forecast into a single verdict — a
0..100 number + Ukrainian rationale — that answers the user's actual
question: "is this a good day to be outside?". It is the only piece of
non-trivial logic in the MVP and the workshop's first example of test-driven
agentic work.

## Requirements

### Requirement: Pure comfortScore function

The library SHALL expose `comfortScore(input)` as a deterministic, side-effect
free function returning `{ value: 0..100, rationale: string }`.

#### Scenario: Warm sunny day

- **Given** `{ tempMaxC: 22, tempMinC: 14, precipProbability: 5, windKmh: 8, weatherCode: 0 }`
- **When** `comfortScore` is called
- **Then** the returned `value` is ≥ 80
- **And** the rationale mentions warmth or dryness

#### Scenario: Cold rainy day

- **Given** `{ tempMaxC: 4, tempMinC: -2, precipProbability: 90, windKmh: 28, weatherCode: 63 }`
- **When** `comfortScore` is called
- **Then** the returned `value` is ≤ 30
- **And** the rationale mentions cold or rain

#### Scenario: Boundary inputs

- **Given** any input within reasonable Earth ranges
- **When** `comfortScore` is called
- **Then** `value` is in the closed interval [0, 100]
- **And** `rationale.length` ≤ 80 characters

### Requirement: Day card shows comfort badge

Each day card MUST display the comfort score as a colored badge.

#### Scenario: Badge coloring

- **Given** a day with `comfortScore.value = 78`
- **When** the day card renders
- **Then** the badge text shows "78"
- **And** the badge uses the green color band (≥ 70)

### Requirement: Weekend summary above grid

The forecast panel MUST render a weekend summary card showing the average of
the next Saturday and Sunday's scores.

#### Scenario: Weekend summary present

- **Given** the active location has a 7-day forecast
- **When** the page renders
- **Then** a single summary card appears above the day grid
- **And** the card shows the weekend average score and rationale
