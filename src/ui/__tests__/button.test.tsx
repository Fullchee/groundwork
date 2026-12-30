import { afterEach, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import { labelContrast } from "../../testing";
import { Button } from "../index";

afterEach(async () => {
  await userEvent.unhover(document.body);
});

test.each(["default", "destructive"] as const)(
  "a hovered %s button keeps a label that is easy to read",
  async (variant) => {
    const screen = await render(
      <Button variant={variant} style={{ transition: "none" }}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });

    await button.hover();

    await expect.poll(() => button.element().matches(":hover")).toBe(true);
    expect(labelContrast(button.element())).toBeGreaterThanOrEqual(4.5);
  },
);
