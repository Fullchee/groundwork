import { expect, test } from "vite-plus/test";
import { render } from "vitest-browser-react";
import { labelContrast } from "../index";

test.each([
  { name: "black on white", color: "#000", backgroundColor: "#fff", contrast: 21 },
  // The page of the test theme is #f7f7f7, so a clear fill counts as that and not as the white card.
  {
    name: "gray on a clear fill",
    color: "#767676",
    backgroundColor: "transparent",
    contrast: 4.24,
  },
])("$name", async ({ color, backgroundColor, contrast }) => {
  const screen = await render(<p style={{ color, backgroundColor }}>Save</p>);

  expect(labelContrast(screen.getByText("Save").element())).toBeCloseTo(contrast, 1);
});
