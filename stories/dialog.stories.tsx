import preview from "../.storybook/preview";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  type DialogContentProps,
} from "../src/ui";

const OpenDialog = (props: DialogContentProps) => (
  <Dialog defaultOpen>
    <DialogTrigger render={<Button variant="outline" />}>Open the dialog</DialogTrigger>
    <DialogContent {...props} />
  </Dialog>
);

const meta = preview.meta({ title: "Dialog", component: OpenDialog });

const actions = (
  <div className="flex gap-3">
    <DialogClose render={<Button size="share" variant="outline" />}>Cancel</DialogClose>
    <DialogClose render={<Button size="share" variant="destructive" />}>Delete</DialogClose>
  </div>
);

export const Center = meta.story({
  args: {
    title: "Delete this item?",
    description: "You cannot undo this.",
    children: actions,
  },
});

/** A label names it for a screen reader, and no title shows. */
export const Labelled = meta.story({
  args: {
    label: "Delete this item",
    children: (
      <>
        <p>Delete this item from the list?</p>
        {actions}
      </>
    ),
  },
});

const page = (
  <div className="flex flex-col gap-4 p-4">
    <p>This text stands in for a form.</p>
    <DialogClose render={<Button />}>Save</DialogClose>
  </div>
);

/** Full screen on a phone, centred on a wider screen. */
export const Modal = meta.story({
  args: { placement: "modal", title: "Edit the item", children: page },
});

/** Full screen on a phone, at the right edge on a wider screen. */
export const SideSheet = meta.story({
  args: { placement: "side-sheet", title: "Item details", children: page },
});
