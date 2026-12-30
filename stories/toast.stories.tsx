import { within } from "storybook/test";
import preview from "../.storybook/preview";
import { BottomSheet, Button, showToast, Toaster, type ToastOptions } from "../src/ui";

const ToastButton = (options: ToastOptions) => (
  <>
    <Button variant="outline" onClick={() => showToast(options)}>
      Show the toast
    </Button>
    <Toaster />
  </>
);

// One toast shows at a time, so each tone needs its own story.
const meta = preview.meta({
  title: "Toast",
  component: ToastButton,
  args: { duration: Number.POSITIVE_INFINITY },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show the toast" }));
  },
});

export const Success = meta.story({ args: { message: "Item saved" } });

export const Plain = meta.story({ args: { message: "Item moved", tone: "plain" } });

export const Failure = meta.story({
  name: "Error",
  args: { message: "Could not save the item. Check your connection.", tone: "error" },
});

export const Busy = meta.story({ args: { message: "Saving the item…", tone: "busy" } });

export const WithAction = meta.story({
  args: { message: "Item deleted", action: { label: "Undo", onAction: () => {} } },
});

// On a phone it moves to the top, so the sheet keeps its buttons in view.
export const OverABottomSheet = meta.story({
  args: { message: "Item skipped", tone: "plain" },
  render: (options) => (
    <>
      <BottomSheet open onOpenChange={() => {}} title="Pick a reason">
        <Button variant="outline" onClick={() => showToast(options)}>
          Show the toast
        </Button>
      </BottomSheet>
      <Toaster />
    </>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const { findByRole } = within(canvasElement.ownerDocument.body);

    await userEvent.click(await findByRole("button", { name: "Show the toast" }));
  },
});
