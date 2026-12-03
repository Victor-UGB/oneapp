import Button from "../../button";
import { SideBarHandle } from "../../ui/sidebar";

export default function DesktopNavbar() {
  return (
    <header className="flex h-14 items-center gap-2 border-b border-border bg-background px-4">
      <SideBarHandle />
    </header>
  );
}
