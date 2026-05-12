# Recording — parallel git worktrees

Date: 2026-05-12
Branch: master (the worktrees are demonstrated separately)

## Why

When capabilities have no dependencies (e.g. `animated-bg` + `comfort-score`
+ `weekend-compare`), two Cursor sessions can run in parallel — each in its
own worktree pointing at a different branch from the same `.git`. This:

- Removes the merge-or-stash dance between branches
- Keeps each agent's context-window focused on one capability
- Lets you compare two implementations of the *same* spec by checking out
  both into separate worktrees

## Setup (live)

```bash
$ git branch demo-worktree-a
$ git branch demo-worktree-b
$ git worktree add ../proj-worktree-a demo-worktree-a
Preparing worktree (checking out 'demo-worktree-a')
HEAD is now at c859a74 docs(phase-7): demo-script.md + PR template with real-behavior-proof gate

$ git worktree add ../proj-worktree-b demo-worktree-b
Preparing worktree (checking out 'demo-worktree-b')
HEAD is now at c859a74 docs(phase-7): demo-script.md + PR template with real-behavior-proof gate

$ git worktree list
C:/Projects/dou/2026-dou-day-workshop-project  c859a74 [master]
C:/Projects/dou/proj-worktree-a                c859a74 [demo-worktree-a]
C:/Projects/dou/proj-worktree-b                c859a74 [demo-worktree-b]
```

## Independent work (live)

```bash
$ cd ../proj-worktree-a
$ echo "// worktree A — capability stub" > docs/worktree-a-note.md
$ git add -A && git commit -m "stub: worktree-a changes"

$ cd ../proj-worktree-b
$ echo "// worktree B — different capability stub" > docs/worktree-b-note.md
$ git add -A && git commit -m "stub: worktree-b changes"
```

After both committed:

```bash
$ git -C ../proj-worktree-a log --oneline | head -3
fda15d7 stub: worktree-a changes
c859a74 docs(phase-7): demo-script.md + PR template with real-behavior-proof gate
fdd8055 merge: weekend-compare capability

$ git -C ../proj-worktree-b log --oneline | head -3
4296ae0 stub: worktree-b changes
c859a74 docs(phase-7): demo-script.md + PR template with real-behavior-proof gate
fdd8055 merge: weekend-compare capability
```

Both diverge from the same base commit — `c859a74`.

## Operational notes

- **`node_modules`** is *not* shared by default. Each worktree runs its own
  `npm install`. On a fast SSD this takes ~10-20 s and is a one-time cost
- **Single dev server per worktree**: Next.js writes to `.next/` so two
  worktrees can run in parallel as long as they use different ports
  (`PORT=3001 npm run dev`)
- **OpenSpec specs**: shared `.git`, so `openspec/specs/` updates from one
  branch land everywhere after merge. To avoid surprises, the lead agent
  rebases child worktrees onto master before they archive their change
- **Shared baseline files** (read-only contract): `AGENTS.md`, `docs/prd.md`,
  `openspec/specs/`. Children consult, don't edit
- **Per-worktree state** (NOT shared): `docs/current-state.md` — the lead
  reintegrates on merge. Each worktree adds an entry to
  `docs/workshop-journal.md` before merging back

## Cleanup

```bash
$ git worktree remove ../proj-worktree-a
$ git worktree remove ../proj-worktree-b
$ git branch -D demo-worktree-a demo-worktree-b
```

## When this earns its keep

- Three capabilities, all unblocked (e.g. `comfort-score`, `animated-bg`,
  `weekend-compare` after `forecast` shipped)
- Recording UI diffs side-by-side ("design A vs design B for the same spec")
- Long-running tasks (a builder + a writer agent on different worktrees so
  neither blocks the other)
