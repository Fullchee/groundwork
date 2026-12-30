import { Toast } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, LoaderCircle, X } from "lucide-react";
import { Button } from "./button";

const ICONS = {
  plain: null,
  success: <CircleCheck aria-hidden className="size-5 shrink-0 gw-text-success" />,
  error: <CircleAlert aria-hidden className="size-5 shrink-0 text-destructive" />,
  busy: <LoaderCircle aria-hidden className="gw-spin size-5 shrink-0 text-muted-foreground" />,
};

type Tone = keyof typeof ICONS;

const toasts = Toast.createToastManager<{ tone: Tone }>();

/** Long enough for a slow reader to read the message and reach its action. */
const DEFAULT_MS = 10_000;

/** Base UI keeps a toast open on 0. */
const UNTIL_CLOSED = 0;

const staysOpen = (tone: Tone) => tone === "error" || tone === "busy";

export interface ToastOptions {
  /** A toast with the same id replaces the one on the screen. */
  id?: string | undefined;
  message: string;
  /** An error or busy toast stays until the reader closes it or another replaces it. */
  tone?: Tone | undefined;
  /** Milliseconds before it closes; `Infinity` keeps it open. */
  duration?: number | undefined;
  action?: { label: string; onAction: () => void } | undefined;
  onClose?: (() => void) | undefined;
}

export function showToast({
  id: givenId,
  message,
  tone = "success",
  duration = staysOpen(tone) ? Number.POSITIVE_INFINITY : DEFAULT_MS,
  action,
  onClose,
}: ToastOptions) {
  const id = toasts.add({
    ...(givenId !== undefined && { id: givenId }),
    title: message,
    type: tone,
    data: { tone },
    timeout: Number.isFinite(duration) ? duration : UNTIL_CLOSED,
    ...(onClose !== undefined && { onClose }),
    ...(action !== undefined && {
      actionProps: {
        children: action.label,
        onClick: () => {
          // The action can open its next toast under this id, and closing after it would close that one.
          toasts.close(id);
          action.onAction();
        },
      },
    }),
  });
}

export const closeToast = (id: string) => toasts.close(id);

function ToastList() {
  return Toast.useToastManager<{ tone: Tone }>().toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      data-toast={toast.id}
      data-tone={toast.data?.tone}
      swipeDirection={["up", "down", "left", "right"]}
      className="absolute inset-x-0 gw-toast-anchor gw-slide-toast gw-rounded-panel border border-border bg-popover text-popover-foreground gw-floating data-limited:hidden"
    >
      <Toast.Content className="flex items-center gap-2 py-1 pr-1 pl-4">
        {ICONS[toast.data?.tone ?? "plain"]}
        <Toast.Title className="min-w-0 flex-1" />
        <Toast.Action render={<Button variant="link" />} />
        <Toast.Close aria-label="Close" render={<Button variant="ghost" size="icon" />}>
          <X aria-hidden />
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

/** Mount it once, above every page. */
export function Toaster() {
  return (
    <Toast.Provider toastManager={toasts} limit={1}>
      <Toast.Portal>
        <Toast.Viewport className="fixed inset-x-4 gw-toast-viewport z-60 mx-auto max-w-112">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
