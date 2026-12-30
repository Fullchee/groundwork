import { FileText, House, RefreshCw, Settings } from "lucide-react";
import { useRef } from "react";
import { within } from "storybook/test";
import preview from "../.storybook/preview";
import { PhoneSidebar, SidebarAction, SidebarButton, SidebarContent, SidebarRow } from "../src/ui";

const PAGES = [
  { name: "Home", icon: House },
  { name: "Documents", icon: FileText },
  { name: "Settings", icon: Settings },
];

function Phone() {
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={frameRef} className="fixed inset-0 gw-touch-swipe-x p-2">
      <SidebarButton />
      <PhoneSidebar swipeRef={frameRef}>
        <SidebarContent
          footer={
            <SidebarAction
              icon={RefreshCw}
              label="Refresh"
              busyLabel="Refreshing…"
              run={() => new Promise(() => {})}
            />
          }
        >
          {PAGES.map(({ name, icon }) => (
            <SidebarRow
              key={name}
              // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label -- SidebarRow fills it
              render={<a href="#page" />}
              icon={icon}
              isCurrent={name === "Home"}
            >
              {name}
            </SidebarRow>
          ))}
        </SidebarContent>
      </PhoneSidebar>
    </div>
  );
}

const meta = preview.meta({ title: "Sidebar", component: Phone });

export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open sidebar" }));
  },
});

export const BusyAction = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open sidebar" }));
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByRole("button", { name: "Refresh" }));
  },
});
