# ADR-0001 — Borrow design system from Linear via getdesign.md

- Status: **accepted**
- Date: 2026-05-12
- Decision driver: BC-BRAND-01, NFR-A11Y-01, BC-DEMO-01

## Context

The workshop demo must look **production-quality** on stage in 1.5 hours.
Building a design system from scratch in that budget is impossible. Letting
the AI agent invent visuals per capability yields five mismatched UIs by the
end of the workshop. We need a single shared aesthetic that every capability
can target without per-feature design sessions.

## Decision

Adopt the Linear-inspired DESIGN.md from [getdesign.md](https://getdesign.md/),
installed via `npx getdesign@latest add linear.app`.

The file is checked in at the repository root as `DESIGN.md` and is the source
of truth for:

- Color tokens (canvas `#010102`, ink `#f7f8f8`, primary `#5e6ad2`, surfaces, hairline)
- Typography scale (display / heading / body / caption with the Linear sans stack)
- Spacing rhythm (4 / 8 / 16 / 24 grid)
- Component patterns (cards, buttons, lists, navigation)
- Motion principles

## Why Linear specifically

- Ultra-minimal dark UI suits a weather dashboard: weather is the content,
  chrome should disappear
- Single chromatic accent (lavender-blue) leaves room for status colors
  (green / yellow / red) on the comfort score badge without clashing
- Dense, technical aesthetic matches the workshop's "no decoration, just signal" mood
- Pre-defined tokens map cleanly to Tailwind 4 CSS variables and shadcn theme

## Consequences

- **Positive:** zero design debt; every capability inherits consistent
  surfaces, typography, motion. Lighthouse accessibility easier to hit
  because contrasts are pre-audited
- **Positive:** the demo looks like a real product, not a tutorial app
- **Negative:** we lose some "weather-app-warmth" — Linear is intentionally
  cold. Mitigation: the animated background capability (FR-ANIM-*) adds the
  warmth via day/night gradients and weather particles, layered above the
  Linear canvas
- **Negative:** if Linear updates their visual language, our DESIGN.md drifts.
  Acceptable for a workshop demo; not a long-lived product

## Alternatives considered

- **Apple weather aesthetic** — beautiful but the existing DESIGN.md (`apple/design-md`)
  is heavy on photography surfaces that don't suit a single-page web app
- **Vercel / Geist** — too monochrome; we want at least one accent to drive the
  comfort-score badge state
- **Stripe** — gorgeous gradients but lighter / brand-pageant feel mismatches a
  data-dense weather grid
- **From scratch** — rejected: 8-12 h of design work we don't have

## Follow-ups

- ADR-0002 — OSM tile attribution rule (placement, contrast)
- After Phase 6 — review whether any DESIGN.md token needs override for the
  comfort-score color states; if yes, update the local DESIGN.md and note here
