import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";
import { cn } from "./cn";

export const Dialog = DialogPrimitive.Root;

export const DialogTrigger = DialogPrimitive.Trigger;

export const DialogClose = DialogPrimitive.Close;

/** For a popup that an app builds itself, so it draws the same backdrop. */
export const SCRIM = "fixed inset-0 z-40 gw-scrim gw-fade";

const popupVariants = cva(
  "fixed z-50 flex flex-col border-border bg-popover text-popover-foreground gw-fade outline-none",
  {
    variants: {
      placement: {
        center:
          "inset-x-4 top-1/2 mx-auto gw-max-h-panel max-w-112 -translate-y-1/2 gap-4 overflow-y-auto overscroll-contain gw-rounded-panel border p-6 gw-floating",
        /** Full screen on phones, where a half-height panel fights the keyboard. */
        modal:
          "inset-0 gw-pt-safe gw-pb-safe gw-wide:inset-x-6 gw-wide:top-1/2 gw-wide:bottom-auto gw-wide:mx-auto gw-wide:gw-max-h-panel gw-wide:max-w-144 gw-wide:-translate-y-1/2 gw-wide:gw-rounded-panel gw-wide:border gw-wide:gw-floating",
        "side-sheet":
          "inset-0 gw-pt-safe gw-pb-safe gw-wide:left-auto gw-wide:w-full gw-wide:max-w-112 gw-wide:border-l",
      },
    },
    defaultVariants: { placement: "center" },
  },
);

interface Titled {
  /** Shown at the top, beside a close button. */
  title: string;
  description?: string | undefined;
  label?: never;
}

interface Untitled {
  title?: never;
  description?: never;
  /** What a screen reader calls it. Leave it out when a `DialogTitle` inside names it. */
  label?: string | undefined;
}

export type DialogContentProps = VariantProps<typeof popupVariants> &
  (Titled | Untitled) & { children: ReactNode };

export function DialogContent({
  placement,
  title,
  description,
  label,
  children,
}: DialogContentProps) {
  // These placements run to the edge of the screen, and leave the padding of their content to the app.
  const isEdgeToEdge = placement === "modal" || placement === "side-sheet";

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={SCRIM} />
      <DialogPrimitive.Popup aria-label={label} className={popupVariants({ placement })}>
        {title !== undefined && (
          <div className={cn("flex items-center gap-2", isEdgeToEdge && "px-4 pt-4")}>
            <DialogTitle>{title}</DialogTitle>
            <DialogPrimitive.Close
              aria-label="Close"
              render={<Button variant="ghost" size="icon" />}
            >
              <X aria-hidden />
            </DialogPrimitive.Close>
          </div>
        )}
        {description !== undefined && (
          <div className={cn(isEdgeToEdge && "px-4")}>
            <DialogDescription>{description}</DialogDescription>
          </div>
        )}
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export const DialogTitle = ({ children }: { children: ReactNode }) => (
  <DialogPrimitive.Title className="min-w-0 flex-1 gw-title">{children}</DialogPrimitive.Title>
);

export const DialogDescription = ({ children }: { children: ReactNode }) => (
  <DialogPrimitive.Description className="text-muted-foreground">
    {children}
  </DialogPrimitive.Description>
);
