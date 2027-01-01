import { load, press, release, type SoundName } from "button-sounds";
import { useEffect } from "react";

export type ButtonSoundProps = {
  /** Hear them all at https://buttons.joshwcomeau.com */
  sound: SoundName;
  /** From 0 to 1. */
  volume?: number;
};

/** Render it once, near the root: every groundwork button then clicks, except `SidebarButton`. Stop rendering it to mute them. */
export function ButtonSound({ sound, volume = 0.5 }: ButtonSoundProps) {
  useEffect(() => load(sound), [sound]);

  useEffect(() => {
    const listeners = new AbortController();
    const options = { signal: listeners.signal, capture: true };
    let isPressed = false;

    window.addEventListener(
      "pointerdown",
      ({ target, button }) => {
        isPressed =
          button === 0 && target instanceof Element && !!target.closest('[data-slot="button"]');
        if (isPressed) press(sound, { volume });
      },
      options,
    );
    window.addEventListener(
      "pointerup",
      () => {
        if (isPressed) release(sound, { volume });
        isPressed = false;
      },
      options,
    );
    // A touch that turns into a scroll never sends pointerup.
    window.addEventListener("pointercancel", () => (isPressed = false), options);

    return () => listeners.abort();
  }, [sound, volume]);

  return null;
}
