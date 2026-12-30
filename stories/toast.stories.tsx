import preview from "../.storybook/preview";
import { Button, showToast, Toaster, type ToastOptions } from "../src/ui";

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
