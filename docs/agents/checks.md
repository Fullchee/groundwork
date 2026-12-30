# Checks

CI runs the first three commands on each push. Run them before you push. They do not depend on each other, so you can run them at the same time.

1. `bun run check`: formatting, lint and types.
2. `bun run test`: the component tests, and each story in both themes, light and dark, with an accessibility check.
3. `bun run build-storybook`: the Storybook that CI publishes to GitHub Pages.

## Look at a changed component

Run `bun run storybook --no-open`, then open `http://localhost:6006`.
