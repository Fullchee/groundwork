import { Drawer } from "@base-ui/react/drawer";
import { useRender } from "@base-ui/react/use-render";
import { Menu, type LucideIcon } from "lucide-react";
import { useState, type ReactElement, type ReactNode, type RefObject } from "react";
import { Button } from "./button";
import { cn } from "./cn";
import { SCRIM } from "./dialog";
import { useSwipeRight } from "./use-swipe-right";

// Each page draws the button beside its title, while the app's frame draws the one sidebar.
const phoneSidebar = Drawer.createHandle();

export const closePhoneSidebar = () => phoneSidebar.close();

/** Hide it at the width where the app shows its sidebar beside the page. */
export const SidebarButton = ({ className }: { className?: string | undefined }) => (
  <Drawer.Trigger
    handle={phoneSidebar}
    render={
      // `ButtonSound` clicks only for the slot "button", so this name keeps it silent.
      <Button
        data-slot="sidebar-button"
        variant="ghost"
        size="icon"
        aria-label="Open sidebar"
        className={cn(className)}
      />
    }
  >
    <Menu aria-hidden />
  </Drawer.Trigger>
);

export interface PhoneSidebarProps {
  /** A swipe right anywhere in this element opens the sidebar. Give it the class `gw-touch-swipe-x`. */
  swipeRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

/** Mount it only while the app has no sidebar beside the page. */
export function PhoneSidebar({ swipeRef, children }: PhoneSidebarProps) {
  useSwipeRight(swipeRef, () => phoneSidebar.open(null));

  return (
    <Drawer.Root handle={phoneSidebar} swipeDirection="left">
      <Drawer.Portal>
        <Drawer.Backdrop className={SCRIM} />
        <Drawer.Viewport className="fixed inset-0 z-50">
          <Drawer.Popup
            aria-label="Sidebar"
            className="h-full w-72 gw-slide-right border-r border-border bg-card gw-pt-safe gw-pb-safe text-foreground outline-none"
          >
            {children}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export interface SidebarContentProps {
  header?: ReactNode;
  /** Stays at the bottom, below the pages. */
  footer?: ReactNode;
  /** The `SidebarRow` of each page. */
  children: ReactNode;
}

/** The same content fills the phone sidebar and the one beside the page. */
export const SidebarContent = ({ header, footer, children }: SidebarContentProps) => (
  <div className="flex h-full flex-col gap-2 overflow-y-auto overscroll-contain p-2">
    {header}
    <nav aria-label="Pages" className="flex flex-col gap-1">
      {children}
    </nav>
    {footer !== undefined && <div className="mt-auto flex flex-col gap-1">{footer}</div>}
  </div>
);

const ROW =
  "flex min-h-12 w-full shrink-0 cursor-pointer items-center gap-3 gw-rounded-control px-3 text-left gw-label gw-focus hover:bg-accent active:bg-accent disabled:pointer-events-none disabled:opacity-50";

export interface SidebarRowProps {
  /** The router's link, such as `<Link to="/notes" />`. */
  render: ReactElement;
  icon: LucideIcon;
  isCurrent: boolean;
  children: ReactNode;
}

export const SidebarRow = ({ render, icon: Icon, isCurrent, children }: SidebarRowProps) =>
  useRender({
    render,
    props: {
      "aria-current": isCurrent ? "page" : undefined,
      className: cn(ROW, isCurrent ? "bg-accent text-primary" : "text-foreground"),
      children: (
        <>
          <Icon
            aria-hidden
            className={cn("size-5 shrink-0", !isCurrent && "text-muted-foreground")}
          />
          {children}
        </>
      ),
    },
  });

export interface SidebarActionProps {
  icon: LucideIcon;
  label: string;
  /** Replaces the label until `run` settles. */
  busyLabel: string;
  run: () => Promise<void>;
  onDone?: (() => void) | undefined;
  disabled?: boolean | undefined;
}

export function SidebarAction({
  icon: Icon,
  label,
  busyLabel,
  run,
  onDone,
  disabled = false,
}: SidebarActionProps) {
  const [isBusy, setIsBusy] = useState(false);

  const start = async () => {
    setIsBusy(true);

    try {
      await run();
    } finally {
      setIsBusy(false);
    }

    onDone?.();
  };

  return (
    <button
      type="button"
      disabled={disabled || isBusy}
      onClick={() => void start()}
      className={cn(ROW, "text-foreground")}
    >
      <Icon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
      {isBusy ? busyLabel : label}
    </button>
  );
}
