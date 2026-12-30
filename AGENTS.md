# groundwork

Setup, use and release: [README.md](README.md).

This repo is public. Keep names, data and copy from the private apps out of code, tests and commits.

## What belongs here

- Code that at least two apps use, and that names nothing from an app's own domain.
- Start a component from shadcn's Base UI version, and change it as little as possible.
- Shapes, spacing and behavior live here. An app sets only colors, fonts and the `--gw-*` variables.

## Styles

- Use Tailwind's numeric spacing and shadcn's color names. An app can clear every other scale, so `p-4` works but `text-sm`, `rounded-md` and `sm:` do not. Add a `gw-` utility or variant to `src/styles.css` instead.
- When you change how a component looks, update its story in `stories/`.
- Keep tap targets at least 48px tall.
- `src/ui/__tests__/app.css` clears Tailwind's theme, so tests run as in the strictest app.

## Checks

Run `bun run check` and `bun run test` before each push. Import inside `src/` with relative paths, because apps compile this source without its path aliases.

## Agent skills

### Issue tracker

Backlog.md tasks in `backlog/`, through `bun run backlog`. Read `docs/agents/issue-tracker.md` before you create, claim or close a task.

### Triage labels

`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human` and `wontfix`. See `docs/agents/triage-labels.md`.

### Checks and worktrees

Read `docs/agents/checks.md` before you push, and `docs/agents/worktrees.md` when you create a worktree.

### Domain docs

One root `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
