type Point = readonly [x: number, y: number];

const STEPS = 8;

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

// A finger's touch events all go to the element it first pressed.
export async function swipe({ from, to }: { from: Point; to: Point }) {
  const target = document.elementFromPoint(...from);

  if (target === null) throw new Error(`Nothing to swipe at ${from.join(", ")}`);

  const send = (type: "touchstart" | "touchmove" | "touchend", step: number) => {
    const touch = new Touch({
      identifier: 1,
      target,
      clientX: from[0] + ((to[0] - from[0]) * step) / STEPS,
      clientY: from[1] + ((to[1] - from[1]) * step) / STEPS,
    });

    target.dispatchEvent(
      new TouchEvent(type, {
        bubbles: true,
        cancelable: true,
        touches: type === "touchend" ? [] : [touch],
        changedTouches: [touch],
      }),
    );
  };

  send("touchstart", 0);

  for (let step = 1; step <= STEPS; step += 1) {
    await nextFrame();
    send("touchmove", step);
  }

  send("touchend", STEPS);
}
