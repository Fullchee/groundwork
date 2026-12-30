import "@fontsource/alegreya-sans/latin-400.css";
import "@fontsource/alegreya-sans-sc/latin-700.css";
import "@fontsource/alegreya/latin-400-italic.css";
import "./themes.css";
import addonA11y from "@storybook/addon-a11y";
import { definePreview } from "@storybook/react-vite";

export default definePreview({
  addons: [addonA11y()],
  parameters: {
    a11y: { test: "error" },
    backgrounds: { disable: true },
  },
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "botanical", title: "Botanical" },
          { value: "ledger", title: "Ledger" },
        ],
      },
    },
    mode: {
      description: "Light or dark",
      toolbar: {
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
      },
    },
  },
  initialGlobals: { theme: "botanical", mode: "light" },
  decorators: [
    (Story, { globals }) => {
      // Dialogs and toasts draw outside the story, so the theme goes on the page.
      Object.assign(document.documentElement.dataset, {
        theme: globals["theme"],
        mode: globals["mode"],
      });
      return Story();
    },
  ],
});
