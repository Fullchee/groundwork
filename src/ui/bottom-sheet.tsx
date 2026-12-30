import { Drawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";
import { SCRIM } from "./dialog";

export type BottomSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
} & (
  | {
      /** Shown at the top, beside a close button. */
      title: string;
      label?: never;
    }
  | {
      title?: never;
      /** What a screen reader calls a sheet that shows no title. */
      label: string;
    }
);

/** It drags down to close on phones, and sits centred on wider screens. */
export function BottomSheet({ open, onOpenChange, title, label, children }: BottomSheetProps) {
  return (
    <Drawer.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Drawer.Portal>
        <Drawer.Backdrop className={SCRIM} />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center gw-wide:items-center">
          <Drawer.Popup
            data-gw-sheet
            aria-label={label}
            className="flex gw-max-h-panel w-full gw-slide-up flex-col overflow-y-auto overscroll-contain gw-rounded-panel rounded-b-none border border-border bg-popover gw-pb-safe text-popover-foreground gw-floating outline-none gw-wide:max-w-112 gw-wide:gw-rounded-panel"
          >
            <div aria-hidden className="flex justify-center pt-3 gw-wide:hidden">
              <div className="h-1 w-8 rounded-full bg-input" />
            </div>
            <Drawer.Content className="flex flex-col gap-4 p-4 gw-wide:p-6">
              {title !== undefined && (
                <div className="flex items-center gap-2">
                  <Drawer.Title className="min-w-0 flex-1 gw-title">{title}</Drawer.Title>
                  <Drawer.Close aria-label="Close" render={<Button variant="ghost" size="icon" />}>
                    <X aria-hidden />
                  </Drawer.Close>
                </div>
              )}
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
