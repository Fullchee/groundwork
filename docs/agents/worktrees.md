# Worktrees

Run these commands in each new worktree. The repo needs no untracked files.

1. `bun install --frozen-lockfile`: the packages, including the Backlog.md CLI.
2. `bunx playwright install --only-shell chromium`: the browser that `bun run test` uses. It also deletes cached browsers that no Playwright install on this machine uses.
