# Product Brief — Weather Explorer / Weekend Trip Planner

## One-line pitch

A keyless, privacy-respecting Next.js weather companion that lets you compare
weather across cities for an upcoming weekend and tells you which destination
feels most comfortable.

## Problem

People planning a short trip (1-3 days) waste minutes flipping between weather
apps that compare cities awkwardly. Most apps require accounts, sign keys, push
ads, or hide the actual day-by-day picture behind a paywall. There is no clean
"glance, decide, go" surface that respects the user's time and their data.

## Target user

- Senior individual contributor planning a city break / weekend escape
- Wants **side-by-side** weather, not "swipe between cards"
- Cares about a few weather variables: temperature feel, rain, wind, sunrise
- Will not install yet another app, but will open a beautiful web page
- Privacy-conscious: no tracking, no account, no API keys leaking into clients

## Solution shape

A single-page Next.js app with three surfaces:

1. **Map + city search** — type a city, see it pinned on an OSM-tiled map;
   click anywhere on the map to pick that location
2. **7-day forecast** — clean card grid with hi/lo, condition icon, precip
   probability, wind. Hourly temperature graph for the next 48 h
3. **Comfort score** — a pure function that turns the forecast into a 0-100
   "weekend comfort" rating with a one-line rationale ("warm, dry, breezy")

Optional capability (time permitting): **Weekend compare** — pick 2-3 cities,
get a side-by-side card table for Saturday + Sunday with comfort scores.

## Why this is a great demo

- **Visual** — maps and weather animations look great in a 1.5 h workshop
- **No secrets** — no env keys, no auth → 100% of the surface is shippable to
  a public Vercel deployment without infra setup
- **Slices cleanly** — search / forecast / map / score / animations are
  independent capabilities that demonstrate parallel agent work
- **Has one piece of real logic** — `comfortScore` is a pure function that
  invites real unit tests and a property-based mindset, perfect for the
  verification-first segment of the workshop
- **Anti-vibe-coding** — it is small enough that ad-hoc prompting could
  ship a working version in 30 min; we use it to prove that the **process**
  (PRD → DESIGN.md → OpenSpec → verify → handoff) is what makes the difference
  between "a demo" and "a maintainable shippable product"

## Non-goals

- User accounts, login, persistence — none
- Server-side database — none
- Multi-language UI — Ukrainian-only (English fallback for tech labels) in MVP
- Mobile apps — responsive web is the deliverable
- Historical climate analysis — only the next 7 days
- Push notifications / scheduled jobs

## Success looks like

- Live Vercel deployment reachable in a single click from QR on the closing slide
- Audience can clone the repo and reproduce every step from `docs/workshop-journal.md`
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95 on the production URL
- One capability ships per OpenSpec change; PRs link to recordings under
  `docs/qa/recordings/`

## Stack rationale (short)

- **Next.js 16 + App Router** — Server Components by default keep client JS
  small; route conventions are AI-friendly (one folder per feature)
- **Open-Meteo** — best-in-class free weather API, no key, generous limits,
  globally available, JSON only
- **Leaflet + OSM** — keyless tiles, zero infra, attribution is a one-liner
- **shadcn/ui** — design system in the repo, not in node_modules; agents can
  edit primitives when DESIGN.md demands it
- **No `geolocation` by default** — privacy stance; user must explicitly click
  "use my location" if we add that capability at all
