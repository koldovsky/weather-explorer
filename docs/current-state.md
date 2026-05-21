# Current State

Last updated: 2026-05-21 11:52 (Kyiv)

## Phase

**Phase 6+: capability `locale-switcher`** (shipped on branch `2026-05-21-add-locale-switcher`)

## Done last session

- **Capability `locale-switcher`** — English default + EN/UK header switcher with cookie persistence
  - OpenSpec change `add-locale-switcher` (proposal/design/tasks + 2 spec deltas, validated strict, archived)
  - Code: `lib/i18n/{locale,index}.ts`, `components/i18n/{I18nProvider,get-request-i18n}.tsx`, `components/shell/LocaleSwitcher.tsx`; Header/Footer/CitySearch/page wired to `getStrings` / `useStrings`
  - Verified: lint, tsc, test (25/25), build green; browser MCP EN↔UK switch + reload persistence; curl SSR `lang="en"` default and `Cookie: locale=uk` Ukrainian
  - Recording: `docs/qa/recordings/locale-switcher.md`; traceability rows added
  - PRD updated: `NFR-I18N-01`, `BC-PRIVACY-03` (locale cookie carve-out)
  - Vitest pinned to 3.2.4 (4.x runner init bug on this Windows setup)

## Stack pinned

- Next.js **16.2.6**, React **19.2.4**, Tailwind **4**, shadcn (base-nova), TypeScript 5, Vitest **3.2.4**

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
