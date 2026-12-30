import { afterEach, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import { labelContrast } from "../../testing";
import { Button, buttonVariants } from "../index";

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

test.each([{ variant: "outline" }, { size: "sm" }] as const)(
  "a link with %o looks like the button",
  async (props) => {
    const screen = await render(
      <>
        <Button {...props}>Save</Button>
        <a href="#page" className={buttonVariants(props)}>
          Open
        </a>
      </>,
    );
    const button = getComputedStyle(screen.getByRole("button").element());
    const link = getComputedStyle(screen.getByRole("link").element());

    expect(link.borderColor).toBe(button.borderColor);
    expect(link.columnGap).toBe(button.columnGap);
  },
);
