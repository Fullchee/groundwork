import { expect, test } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import { BottomSheet, Button, showToast, Toaster } from "../index";

const App = ({ isSheetOpen }: { isSheetOpen: boolean }) => (
  <>
    <Toaster />
    <BottomSheet open={isSheetOpen} onOpenChange={() => {}} title="Pick a reason">
      <Button>Add a note</Button>
    </BottomSheet>
  </>
);

test("on a phone, a toast leaves the buttons of an open sheet uncovered", async () => {
  await page.viewport(390, 800);
  const screen = await render(<App isSheetOpen />);
  const button = screen.getByRole("button", { name: "Add a note" });
  await expect.element(button).toBeVisible();

  showToast({ message: "Skipped" });

  const toast = screen.getByRole("dialog", { name: "Skipped" });
  await expect.element(toast).toBeVisible();
  const { top, bottom } = toast.element().getBoundingClientRect();
  expect(top).toBe(16);
  expect(bottom).toBeLessThan(button.element().getBoundingClientRect().top);
});

test("with no sheet open, a toast stays at the bottom", async () => {
  await page.viewport(390, 800);
  const screen = await render(<App isSheetOpen={false} />);

  showToast({ message: "Saved" });

  const toast = screen.getByRole("dialog", { name: "Saved" });
  await expect.element(toast).toBeVisible();
  expect(toast.element().getBoundingClientRect().bottom).toBe(800 - 16);
});
