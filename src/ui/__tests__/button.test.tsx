import { afterEach, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import { Button } from "../index";

const canvas = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });

/** Draws the colors over each other, as the browser does, and reads the pixel back. */
function paint(...colors: string[]) {
  if (!canvas) throw new Error("no 2D canvas");
  canvas.clearRect(0, 0, 1, 1);

  for (const color of colors) {
    canvas.fillStyle = color;
    canvas.fillRect(0, 0, 1, 1);
  }

  return [...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3);
}

const luminance = (rgb: number[]) => {
  const [r = 0, g = 0, b = 0] = rgb.map((value) => {
    const share = value / 255;

    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function contrast(element: Element) {
  const { color, backgroundColor } = getComputedStyle(element);
  const page = getComputedStyle(document.documentElement).getPropertyValue("--color-background");
  const label = luminance(paint(page, backgroundColor, color));
  const fill = luminance(paint(page, backgroundColor));

  return (Math.max(label, fill) + 0.05) / (Math.min(label, fill) + 0.05);
}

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
    const atRest = getComputedStyle(button.element()).backgroundColor;

    await button.hover();

    await expect.poll(() => getComputedStyle(button.element()).backgroundColor).not.toBe(atRest);
    expect(contrast(button.element())).toBeGreaterThanOrEqual(4.5);
  },
);
