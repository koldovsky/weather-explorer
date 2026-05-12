# Current State

Last updated: 2026-05-12 23:20 (Kyiv)

## Phase

**Phase 6: capability `shell` + `city-search`** (shipped on branch `2026-05-12-add-shell-and-search`)

## Done last session (Phase 0 + 1 + 2 + 3)

- **Phase 0 — Bootstrap:** `create-next-app` + `shadcn init -d` + `@fission-ai/openspec init`
- **Phase 1 — MCP + skills + fallow:** `.cursor/mcp.json`, Vercel agent-skills, caveman, fallow baseline
- **Phase 2 — AGENTS.md contract:** extended Next 16 default with handoff protocol, import boundaries, DoD, verification gates; `.cursor/rules/project-conventions.mdc`; journal + current-state files
- **Phase 3 — PRD + brief:** `docs/product-brief.md` (narrative), `docs/prd.md` (FR/NFR/TC/BC IDs for shell, search, forecast, map, comfort, animated-bg, weekend-compare)
- **Phase 4 — DESIGN.md + ADRs:** `DESIGN.md` (Linear via `npx getdesign add linear.app`, 548 lines), `docs/adr/0001-design-system-from-getdesign-md.md`, `docs/adr/0002-osm-tiles-and-attribution.md`
- **Phase 5 — MVP capability plan:** `docs/mvp-capability-plan.md` with Mermaid dependency graph, 7 capabilities (shell, city-search, forecast, map, comfort-score, animated-bg, weekend-compare), 4 recommended parallel sessions
- **Phase 6 (first cap) — shell + city-search:**
  - OpenSpec change `2026-05-12-add-shell-and-search` (proposal/design/tasks + 2 spec deltas, validated strict)
  - Code: `lib/i18n/{uk,en,index}.ts`, `lib/weather/{schemas,geocoding}.ts` (Zod + Result type, pure, framework-free), `components/{shell/{Header,Footer},search/CitySearch}.tsx`, `app/{layout,page,globals.css}.tsx` rewritten with DESIGN.md tokens
  - Verified: lint green, `tsc --noEmit` green, `npm run build` green (Next 16 + Turbopack static prerender), curl `/` shows Ukrainian copy, Open-Meteo geocoding returns Київ/Kyiv results
  - Archived to `openspec/specs/{shell,city-search}/spec.md`; change folder moved to `openspec/changes/archive/`
  - Recording: `docs/qa/recordings/shell-and-search.md`; traceability rows added to `docs/qa/traceability-matrix.md`

## Stack pinned

- Next.js **16.2.6**, React **19.2.4**, Tailwind **4**, shadcn (base-nova), TypeScript 5

## Next 1-2 tasks

- [ ] Take screenshots of the live app for slides (`pages/practice/04-demo-walkthrough.md`)
- [ ] Add Vercel preview-comments / monitoring dashboard link to slides
- [ ] (Optional) Make GitHub Actions CI a *required* check on `master` (Settings → Branches)

## Prod URL

- **Production**: https://weather-explorer-lemon.vercel.app
- **GitHub repo**: https://github.com/koldovsky/weather-explorer (private)
- Deployment dashboard: https://vercel.com/koldovsky1s-projects/weather-explorer
- First successful deploy: 2026-05-13 (`dpl_CUrLAsSqL517tXgfYDEn1aYm5mv8`)
- Auto-deploy on `git push origin master`: enabled via Vercel git integration

## Blockers

(none)

## Links

- Workshop slides repo: [koldovsky/2026-dou-day-workshop](https://github.com/koldovsky/2026-dou-day-workshop)
- Plan file (driving this work): `c:/Users/koldo/.cursor/plans/weather-explorer-demo-build_bcbf26ce.plan.md`
