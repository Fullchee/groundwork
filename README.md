# groundwork

React components that several web apps share, built on [Base UI](https://base-ui.com) and Tailwind CSS v4. Every app gets the same shapes and behavior, and sets its own colors and fonts.

See every component in two themes: [fullchee.github.io/groundwork](https://fullchee.github.io/groundwork/).

- `groundwork/ui`: sidebar, button, dialog, bottom sheet and toast, plus the `useSwipeRight` hook.
- `groundwork/testing`: `swipe`, which sends the touch events of a finger in a browser test.
- `groundwork/styles.css`: the styles that the components need.

## Use it in an app

1. Install a tag, with the peer dependencies in [package.json](package.json):

   ```bash
   bun add github:Fullchee/groundwork#v0.1.5
   ```

2. Import the styles after Tailwind. If the app clears Tailwind's theme with `--*: initial`, import them after that file.

   ```css
   @import "tailwindcss";
   @import "groundwork/styles.css";
   ```

3. Define these colors in the app's `@theme`: `background`, `foreground`, `card`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `accent`, `muted-foreground`, `destructive`, `border`, `input` and `ring`.
4. Set fonts, and any other `--gw-*` variable from [styles.css](src/styles.css), on `:root`:

   ```css
   :root {
     --gw-label-font: "Alegreya Sans SC", sans-serif;
     --gw-title-font: Alegreya, serif;
   }
   ```

The package ships TypeScript source, so the app's bundler compiles it.

## Work on it

```bash
bun install
bun run storybook
bun run check
bun run test
```

`storybook` shows the components at `localhost:6006`. `test` also runs each story in both themes, light and dark, and fails on an accessibility violation.

To release, raise `version` in `package.json`, commit, then push a tag of the same number, such as `v0.2.0`.
