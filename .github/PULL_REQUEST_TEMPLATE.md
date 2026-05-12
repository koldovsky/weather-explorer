# Capability: <short name>

OpenSpec change: `openspec/changes/<YYYY-MM-DD>-add-<capability>/`

## Summary

<!-- 2–3 sentences. What changed, why, what user-visible behaviour shipped. -->

## Verification gates (must be green before merge)

- [ ] `npm run lint`
- [ ] `npx tsc --noEmit`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npx openspec validate --all --strict`

## Real-behavior proof

> Required. Paste the curl / Vitest / chrome-devtools output that proves the
> capability works end-to-end. Link to `docs/qa/recordings/<capability>.md`.

```text
$ <command>
<output>
```

## Traceability

- FR IDs covered: …
- `docs/qa/traceability-matrix.md` updated: yes / no
- Baseline spec at `openspec/specs/<capability>/spec.md`: yes / no
- `docs/workshop-journal.md` entry: yes / no

## Risks / follow-ups

<!-- Anything the next agent needs to know. Edge cases, performance, a11y. -->
