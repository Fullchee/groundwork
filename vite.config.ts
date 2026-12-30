import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";

// Vitest writes the project name onto it, so each project needs its own.
const chromium = () => ({
  enabled: true,
  headless: true,
  provider: playwright(),
  screenshotFailures: false,
  instances: [{ browser: "chromium" as const }],
});

const allThemes = [
  { theme: "botanical", mode: "light" },
  { theme: "botanical", mode: "dark" },
  { theme: "ledger", mode: "light" },
  { theme: "ledger", mode: "dark" },
];

// Storybook's own "Run tests" button sets this, and gives every story project one name, which Vitest refuses.
const storyThemes = process.env["VITEST_STORYBOOK"] ? allThemes.slice(0, 1) : allThemes;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // With an empty cache, as in CI, a dependency found mid-run reloads the page with a second copy of React.
  optimizeDeps: { include: ["react-dom/client", "button-sounds"] },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "ui",
          include: ["src/**/__tests__/**/*.test.tsx"],
          setupFiles: ["./src/ui/__tests__/setup.ts"],
          browser: chromium(),
        },
      },
      ...storyThemes.map(({ theme, mode }) => ({
        extends: true as const,
        plugins: [
          storybookTest({ initialGlobals: { theme, mode, viewport: { value: "mobile2" } } }),
        ],
        test: { name: `stories ${theme} ${mode}`, browser: chromium() },
      })),
    ],
  },
  // The Backlog.md CLI writes tasks in its own Markdown style.
  fmt: { ignorePatterns: ["backlog/**"] },
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "import", "promise", "react", "jsx-a11y"],
    categories: { correctness: "error" },
    rules: { "import/no-cycle": "error", "react/rules-of-hooks": "error" },
  },
});
