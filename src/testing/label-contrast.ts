const SURFACES = ["background", "card", "popover"];

const canvas = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });

/** Draws the colors over each other, as the browser does, and gives the luminance of the result. */
function luminance(...colors: string[]) {
  if (canvas === null) throw new Error("This browser has no 2D canvas");
  canvas.clearRect(0, 0, 1, 1);

  for (const color of colors) {
    canvas.fillStyle = color;
    canvas.fillRect(0, 0, 1, 1);
  }

  const [red = 0, green = 0, blue = 0] = [...canvas.getImageData(0, 0, 1, 1).data].map((value) => {
    const share = value / 255;

    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/**
 * The WCAG contrast of an element's text on its own fill, as drawn now. A tinted fill shows what is behind it, so
 * this is the lowest value over the app's `background`, `card` and `popover`. Turn the element's transition off first.
 */
export function labelContrast(element: Element) {
  const { color, backgroundColor } = getComputedStyle(element);
  const theme = getComputedStyle(document.documentElement);

  const ratios = SURFACES.map((name) => {
    const surface = theme.getPropertyValue(`--color-${name}`);

    if (surface === "") throw new Error(`The app's theme has no --color-${name}`);
    const fill = luminance(surface, backgroundColor);
    const label = luminance(surface, backgroundColor, color);

    return (Math.max(label, fill) + 0.05) / (Math.min(label, fill) + 0.05);
  });

  return Math.min(...ratios);
}
