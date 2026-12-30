import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // With an empty cache, as in CI, a dependency found mid-run reloads the page with a second copy of React.
  optimizeDeps: { include: ["react-dom/client"] },
  test: {
    include: ["src/**/__tests__/**/*.test.tsx"],
    setupFiles: ["./src/ui/__tests__/setup.ts"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      screenshotFailures: false,
      instances: [{ browser: "chromium" }],
    },
  },
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "import", "promise", "react", "jsx-a11y"],
    categories: { correctness: "error" },
    rules: { "import/no-cycle": "error", "react/rules-of-hooks": "error" },
  },
});
