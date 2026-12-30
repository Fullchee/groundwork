import { NotebookPen, RefreshCw } from "lucide-react";
import { useRef } from "react";
import { beforeEach, expect, test, vi } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import { swipe } from "../../testing";
import {
  closePhoneSidebar,
  PhoneSidebar,
  SidebarAction,
  SidebarButton,
  SidebarContent,
  SidebarRow,
} from "../index";

const noRefresh = () => Promise.resolve();

function Phone({ refresh = noRefresh }: { refresh?: () => Promise<void> }) {
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={frameRef} className="fixed inset-0 gw-touch-swipe-x">
      <SidebarButton />
      <PhoneSidebar swipeRef={frameRef}>
        <SidebarContent
          footer={
            <SidebarAction
              icon={RefreshCw}
              label="Refresh"
              busyLabel="Refreshing…"
              run={refresh}
              onDone={closePhoneSidebar}
            />
          }
        >
          {/* oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label -- SidebarRow fills it */}
          <SidebarRow render={<a href="#notes" />} icon={NotebookPen} isCurrent>
            Notes
          </SidebarRow>
        </SidebarContent>
      </PhoneSidebar>
    </div>
  );
}

beforeEach(async () => {
  await page.viewport(390, 800);
});

test("the button opens it, and it marks the open page", async () => {
  const screen = await render(<Phone />);

  await screen.getByRole("button", { name: "Open sidebar" }).click();

  const row = screen.getByRole("dialog", { name: "Sidebar" }).getByRole("link", { name: "Notes" });
  await expect.element(row).toHaveAttribute("aria-current", "page");
  expect(row.element().getBoundingClientRect().height).toBe(48);
});

test("a swipe right opens it and a swipe left closes it", async () => {
  const screen = await render(<Phone />);
  const sidebar = screen.getByRole("dialog", { name: "Sidebar" });

  await swipe({ from: [100, 400], to: [300, 410] });
  await expect.element(sidebar).toBeVisible();
  await expect.poll(() => sidebar.element().getBoundingClientRect().left).toBe(0);

  await swipe({ from: [200, 400], to: [20, 410] });
  await expect.element(sidebar).not.toBeInTheDocument();
});

test("an action shows that it is busy, then closes the sidebar", async () => {
  const { promise, resolve } = Promise.withResolvers<void>();
  const refresh = vi.fn(() => promise);
  const screen = await render(<Phone refresh={refresh} />);
  const sidebar = screen.getByRole("dialog", { name: "Sidebar" });
  await screen.getByRole("button", { name: "Open sidebar" }).click();

  await sidebar.getByRole("button", { name: "Refresh" }).click();
  await expect.element(sidebar.getByRole("button", { name: "Refreshing…" })).toBeDisabled();
  resolve();

  await expect.element(sidebar).not.toBeInTheDocument();
});
