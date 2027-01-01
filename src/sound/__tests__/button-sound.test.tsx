import { load, press, release } from "button-sounds";
import { beforeEach, expect, test, vi } from "vite-plus/test";
import { render } from "vitest-browser-react";
import { Button, SidebarButton } from "../../ui";
import { ButtonSound } from "../index";

vi.mock("button-sounds", () => ({ load: vi.fn(), press: vi.fn(), release: vi.fn() }));

beforeEach(() => {
  vi.clearAllMocks();
});

test("a groundwork button plays a press and a release", async () => {
  const screen = await render(
    <>
      <ButtonSound sound="hi75-soft" volume={0.3} />
      <Button>Save</Button>
    </>,
  );
  expect(load).toHaveBeenCalledWith("hi75-soft");

  await screen.getByRole("button").click();

  expect(press).toHaveBeenCalledExactlyOnceWith("hi75-soft", { volume: 0.3 });
  expect(release).toHaveBeenCalledExactlyOnceWith("hi75-soft", { volume: 0.3 });
});

test("only groundwork buttons play a sound", async () => {
  const screen = await render(
    <>
      <ButtonSound sound="hi75-soft" />
      <button type="button">Plain</button>
    </>,
  );

  await screen.getByRole("button").click();

  expect(press).not.toHaveBeenCalled();
  expect(release).not.toHaveBeenCalled();
});

test("the button that opens the sidebar plays no sound", async () => {
  const screen = await render(
    <>
      <ButtonSound sound="hi75-soft" />
      <SidebarButton />
    </>,
  );

  await screen.getByRole("button", { name: "Open sidebar" }).click();

  expect(press).not.toHaveBeenCalled();
  expect(release).not.toHaveBeenCalled();
});

test("buttons are silent once the app stops rendering it", async () => {
  const screen = await render(
    <>
      <ButtonSound sound="hi75-soft" />
      <Button>Save</Button>
    </>,
  );
  await screen.rerender(<Button>Save</Button>);

  await screen.getByRole("button").click();

  expect(press).not.toHaveBeenCalled();
});

test("a touch that turns into a scroll plays no release", async () => {
  const screen = await render(
    <>
      <ButtonSound sound="hi75-soft" />
      <Button>Save</Button>
    </>,
  );
  const button = screen.getByRole("button").element();

  button.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  button.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true }));
  document.body.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));

  expect(press).toHaveBeenCalledOnce();
  expect(release).not.toHaveBeenCalled();
});
