# Deploy — Vercel + GitHub Actions

## CI (GitHub Actions)

`.github/workflows/ci.yml` runs on every push to `master` and every PR:

- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npx openspec validate --all --strict`

All five gates MUST be green before merge. Configure these as required
checks in the GitHub repo settings (Settings → Branches → Branch protection
rule for `master`).

## Vercel (interactive, one-time)

The project is intentionally **keyless** — no environment variables needed.
The `vercel.json` in the repo configures `framework: nextjs`, build/install
commands, and a few hardening headers.

### Path A — Vercel CLI

```bash
# from project root
npx vercel@latest login              # browser SSO flow
npx vercel@latest link                # ↳ pick the team + a fresh project name
npx vercel@latest env pull            # writes .env.local (empty by design)
npx vercel@latest                     # deploy to preview
npx vercel@latest --prod              # deploy to production
```

The first deploy creates the project on Vercel and prints both the preview
and production URLs. Subsequent pushes to `master` trigger auto-deploys via
the GitHub integration.

### Path B — Vercel MCP (inside Cursor)

If you have the Vercel MCP installed in your Cursor session (configured in
`.cursor/mcp.json` and `.mcp.json` already in the repo):

1. Ask the agent to run the Vercel `link` tool — it will prompt you for team
   + project name.
2. Ask the agent to run `deploy` (preview) and `deploy --prod`.
3. The agent reports the preview URL and the production URL. Paste the
   production URL into `docs/current-state.md` under `Prod URL`.

This path keeps the entire deploy flow inside the conversation — no
separate terminal.

## After deploy

- Add the production URL to the top of `docs/current-state.md`
- Add the production URL + first-deploy date to `docs/workshop-journal.md`
  as the closing entry
- Take a screenshot of the live page for the slides (`pages/practice/`)

## Rollback

```bash
# list recent deployments
npx vercel@latest deployments

# alias the previous one to the prod domain
npx vercel@latest alias set <previous-deploy-url> <your-domain>
```

Or use the Vercel UI: Project → Deployments → "Promote to Production" on the
older deploy.

## Cost

Hobby tier is enough for a workshop demo:

- 100 GB-Hours of compute / month
- Unlimited preview deployments
- No paid integrations
- Open-Meteo (forecast + geocoding) is keyless
- OSM tiles are free (with attribution, already wired in)
