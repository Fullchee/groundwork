import { useState } from "react";
import preview from "../.storybook/preview";
import { BottomSheet, Button } from "../src/ui";

type Name = { title: string } | { label: string };

function OpenSheet(name: Name) {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open the sheet
      </Button>
      <BottomSheet open={open} onOpenChange={setOpen} {...name}>
        {["First choice", "Second choice", "Third choice"].map((choice) => (
          <Button key={choice} variant="outline" onClick={() => setOpen(false)}>
            {choice}
          </Button>
        ))}
      </BottomSheet>
    </>
  );
}

const meta = preview.meta({ title: "Bottom sheet", component: OpenSheet });

export const Titled = meta.story({ args: { title: "Choose one" } });

/** A label names it for a screen reader, and no title shows. */
export const Labelled = meta.story({ args: { label: "Choose one" } });
