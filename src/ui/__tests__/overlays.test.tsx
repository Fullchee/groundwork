import { useState } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import {
  BottomSheet,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  showToast,
  Toaster,
} from "../index";

test.each(["Close", "Cancel"])(
  "a dialog opens from its trigger, and closes on %s",
  async (button) => {
    const screen = await render(
      <Dialog>
        <DialogTrigger render={<Button />}>Delete</DialogTrigger>
        <DialogContent title="Delete this expense?" description="It leaves your tax summary.">
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button variant="destructive">Delete expense</Button>
        </DialogContent>
      </Dialog>,
    );

    await screen.getByRole("button", { name: "Delete" }).click();
    const dialog = screen.getByRole("dialog", { name: "Delete this expense?" });
    await expect.element(dialog).toHaveAccessibleDescription("It leaves your tax summary.");
    await dialog.getByRole("button", { name: button }).click();

    await expect.element(dialog).not.toBeInTheDocument();
  },
);

function CategorySheet() {
  const [open, setOpen] = useState(true);

  return (
    <BottomSheet open={open} onOpenChange={setOpen} title="Choose a category">
      <Button variant="outline">Travel</Button>
    </BottomSheet>
  );
}

test("a bottom sheet is named by its title, and closes from its close button", async () => {
  const screen = await render(<CategorySheet />);
  const sheet = screen.getByRole("dialog", { name: "Choose a category" });

  await expect.element(sheet.getByRole("button", { name: "Travel" })).toBeVisible();
  await sheet.getByRole("button", { name: "Close" }).click();

  await expect.element(sheet).not.toBeInTheDocument();
});

describe("a toast", () => {
  // A toast under the pointer never times out, and the pointer stays where the last test clicked.
  beforeEach(async () => {
    await userEvent.hover(document.documentElement, { position: { x: 0, y: 0 } });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("runs its action once and closes", async () => {
    const onAction = vi.fn<() => void>();
    const screen = await render(<Toaster />);

    showToast({ message: "Expense deleted", action: { label: "Undo", onAction } });
    await screen.getByRole("button", { name: "Undo" }).click();

    await expect.element(screen.getByText("Expense deleted")).not.toBeInTheDocument();
    expect(onAction).toHaveBeenCalledOnce();
  });

  test("shows above an open bottom sheet, and closing it leaves the sheet open", async () => {
    const screen = await render(
      <>
        <Toaster />
        <CategorySheet />
      </>,
    );
    const sheet = screen.getByRole("dialog", { name: "Choose a category" });
    await expect.element(sheet.getByRole("button", { name: "Travel" })).toBeVisible();

    showToast({ message: "Could not save", tone: "error" });
    const toast = screen.getByRole("dialog", { name: "Could not save" });
    await toast.hover();
    await toast.getByRole("button", { name: "Close" }).click();

    await expect.element(screen.getByText("Could not save")).not.toBeInTheDocument();
    await expect.element(sheet).toHaveAttribute("data-open");
  });

  test("closes by itself after a success", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const screen = await render(<Toaster />);

    showToast({ message: "Expense saved" });
    await expect.element(screen.getByText("Expense saved")).toBeVisible();
    await vi.advanceTimersByTimeAsync(11_000);

    await expect.element(screen.getByText("Expense saved")).not.toBeInTheDocument();
  });

  test("stays after an error until the reader closes it", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const screen = await render(<Toaster />);

    showToast({ message: "Could not save", tone: "error" });
    await expect.element(screen.getByText("Could not save")).toBeVisible();
    await vi.advanceTimersByTimeAsync(60_000);
    await expect.element(screen.getByText("Could not save")).toBeVisible();
    await screen.getByText("Could not save").hover();
    await screen.getByRole("button", { name: "Close" }).click();

    await expect.element(screen.getByText("Could not save")).not.toBeInTheDocument();
  });
});

test.each(["modal", "side-sheet"] as const)(
  "a titled %s keeps its title and close button off the edge of the screen",
  async (placement) => {
    const screen = await render(
      <Dialog open>
        <DialogContent placement={placement} title="Edit the item">
          Fields
        </DialogContent>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Edit the item" });
    await expect.element(dialog).toBeVisible();

    const edge = dialog.element().getBoundingClientRect();
    const title = screen.getByRole("heading").element().getBoundingClientRect();
    const close = dialog.getByRole("button", { name: "Close" }).element().getBoundingClientRect();
    expect(title.left - edge.left).toBeGreaterThanOrEqual(16);
    expect(edge.right - close.right).toBeGreaterThanOrEqual(16);
    expect(close.top - edge.top).toBeGreaterThanOrEqual(16);
  },
);
