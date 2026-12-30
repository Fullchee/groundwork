import { useEffect, useRef, type RefObject } from "react";

const SWIPE_PX = 32;

// A finger that scrolls the page drifts sideways too.
const SIDEWAYS_RATIO = 2;

const TEXT_FIELD = "input, textarea";

function scrollsSideways(target: Element, area: Element) {
  for (let element: Element | null = target; element !== null; element = element.parentElement) {
    if (element === area) return false;
    const overflows = element.scrollWidth > element.clientWidth;

    if (overflows && ["auto", "scroll"].includes(getComputedStyle(element).overflowX)) return true;
  }

  return false;
}

// It works from anywhere in `areaRef`, since Android's own Back gesture takes the screen's edge.
export function useSwipeRight(areaRef: RefObject<HTMLElement | null>, onSwipe: () => void) {
  const onSwipeRef = useRef(onSwipe);

  useEffect(() => {
    onSwipeRef.current = onSwipe;
  });

  // React's own touch events also arrive from a sheet that the page opened over itself.
  useEffect(() => {
    const area = areaRef.current;

    if (area === null) return;
    let start: { x: number; y: number } | null = null;

    const onStart = ({ touches, target }: TouchEvent) => {
      const [touch, second] = touches;

      start = null;

      if (
        touch === undefined ||
        second !== undefined ||
        !(target instanceof Element) ||
        target.closest(TEXT_FIELD) !== null ||
        scrollsSideways(target, area)
      )
        return;

      start = { x: touch.clientX, y: touch.clientY };
    };

    const onMove = ({ touches, target, defaultPrevented }: TouchEvent) => {
      const [touch, second] = touches;

      if (start === null || touch === undefined) return;
      const right = touch.clientX - start.x;
      const isSideways = Math.abs(right) > SIDEWAYS_RATIO * Math.abs(touch.clientY - start.y);

      if (defaultPrevented || second !== undefined) start = null;
      else if (isSideways && Math.abs(right) >= SWIPE_PX) {
        start = null;

        if (right < 0) return;
        // A browser sends this when it takes over a touch; it ends a hold that waits under the finger.
        target?.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true }));
        onSwipeRef.current();
      }
    };

    const onEnd = () => {
      start = null;
    };

    area.addEventListener("touchstart", onStart, { passive: true });
    area.addEventListener("touchmove", onMove, { passive: true });
    area.addEventListener("touchend", onEnd);
    area.addEventListener("touchcancel", onEnd);

    return () => {
      area.removeEventListener("touchstart", onStart);
      area.removeEventListener("touchmove", onMove);
      area.removeEventListener("touchend", onEnd);
      area.removeEventListener("touchcancel", onEnd);
    };
  }, [areaRef]);
}
