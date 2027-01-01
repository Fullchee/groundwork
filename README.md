# groundwork

React components that several web apps share, built on [Base UI](https://base-ui.com) and Tailwind CSS v4. Every app gets the same shapes and behavior, and sets its own colors and fonts.

See every component in two themes: [fullchee.github.io/groundwork](https://fullchee.github.io/groundwork/).

- `groundwork/ui`: sidebar, button, dialog, bottom sheet and toast, plus the `useSwipeRight` hook.
- `groundwork/sound`: `ButtonSound`, which makes every groundwork button click, except the one that opens the sidebar. It is optional.
- `groundwork/testing`: helpers for browser tests. `swipe` sends the touch events of a finger, and `labelContrast` measures how readable a button is in your colors.
- `groundwork/styles.css`: the styles that the components need.

## Use it in an app

1. Install a tag, with the peer dependencies in [package.json](package.json):

   ```bash
   bun add github:Fullchee/groundwork#v0.2.2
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

5. Test that your colors keep every button readable. groundwork works out the pressed colors from yours. Repeat the test for each `variant` you use, and in dark mode:

   ```tsx
   import { labelContrast } from "groundwork/testing";

   test("a button is easy to read, at rest and under a pointer", async () => {
     const screen = await render(<Button className="transition-none">Save</Button>);
     const button = screen.getByRole("button");
     expect(labelContrast(button.element())).toBeGreaterThanOrEqual(4.5);

     await button.hover();
     expect(labelContrast(button.element())).toBeGreaterThanOrEqual(4.5);
   });
   ```

The package ships TypeScript source, so the app's bundler compiles it.

### Add button sounds

1. Run `bun add button-sounds`.
2. Pick a sound from [Button Sounds](https://buttons.joshwcomeau.com), and render `ButtonSound` once, near the root. Give people a way to turn it off:

   ```tsx
   import { ButtonSound } from "groundwork/sound";

   <>
     {soundOn && <ButtonSound sound="hi75-soft" volume={0.3} />}
     <App />
   </>;
   ```

3. To make a link that uses `buttonVariants` click too, add `data-slot="button"` to it.

The sound loads from the jsDelivr CDN. To host it yourself, read [self-hosting the audio files](https://github.com/joshwcomeau/button-sounds/blob/main/docs/self-hosting-audio-files.md).

## Work on it

```bash
bun install
bun run storybook
bun run check
bun run test
```

`storybook` shows the components at `localhost:6006`. `test` also runs each story in both themes, light and dark, and fails on an accessibility violation.

To release, raise `version` in `package.json`, commit, then push a tag of the same number, such as `v0.2.0`.
