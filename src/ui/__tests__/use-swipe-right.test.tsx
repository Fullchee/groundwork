import { useRef } from "react";
import { expect, test, vi } from "vite-plus/test";
import { render } from "vitest-browser-react";
import { useSwipeRight } from "../index";
import { swipe } from "../../testing";

function SwipeArea({ onSwipe }: { onSwipe: () => void }) {
  const areaRef = useRef<HTMLDivElement>(null);

  useSwipeRight(areaRef, onSwipe);

  return (
    <div ref={areaRef} className="fixed inset-0">
      <div className="h-15 overflow-x-auto">
        <div className="h-11 w-320" />
      </div>
      <input aria-label="Name" className="block h-15 w-full" />
    </div>
  );
}

const Y_OF = { table: 20, field: 90, page: 260 };

test.each([
  { from: "page", calls: 1 },
  { from: "table", calls: 0 },
  { from: "field", calls: 0 },
] as const)("a swipe right that starts on the $from calls back $calls times", async (row) => {
  const onSwipe = vi.fn<() => void>();
  await render(<SwipeArea onSwipe={onSwipe} />);
  const y = Y_OF[row.from];

  await swipe({ from: [50, y], to: [250, y] });

  expect(onSwipe).toHaveBeenCalledTimes(row.calls);
});

test.each([
  { name: "a swipe left", to: [50, 260] },
  { name: "a scroll that drifts sideways", to: [290, 400] },
] as const)("$name is ignored", async ({ to }) => {
  const onSwipe = vi.fn<() => void>();
  await render(<SwipeArea onSwipe={onSwipe} />);

  await swipe({ from: [250, 260], to });

  expect(onSwipe).not.toHaveBeenCalled();
});

test("a swipe right ends a hold that waits under the finger", async () => {
  const onPointerCancel = vi.fn<() => void>();
  await render(
    <div onPointerCancel={onPointerCancel}>
      <SwipeArea onSwipe={vi.fn<() => void>()} />
    </div>,
  );

  await swipe({ from: [50, 260], to: [250, 260] });

  expect(onPointerCancel).toHaveBeenCalledOnce();
});

test("a touch that another handler took over is ignored", async () => {
  const onSwipe = vi.fn<() => void>();
  await render(<SwipeArea onSwipe={onSwipe} />);
  const target = document.elementFromPoint(50, 260);
  const area = target?.parentElement;
  if (!area) throw new Error("no swipe area on the page");
  const takeOver = (event: Event) => event.preventDefault();
  // Capture runs first, as a handler on a child would.
  area.addEventListener("touchmove", takeOver, { capture: true, passive: false });

  await swipe({ from: [50, 260], to: [250, 260] });

  area.removeEventListener("touchmove", takeOver, { capture: true });
  expect(onSwipe).not.toHaveBeenCalled();
});
