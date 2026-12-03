import Button from "../../button";
import { SidebarContent, SidebarFooter, SidebarHeader } from "../../ui/sidebar";
import DesktopNavbar from "./desktop-navbar";

export default function DesktopSidebar() {
  return (
    <div className="">
      <SidebarHeader></SidebarHeader>
      <SidebarContent>
        <Button>Manager Dashboard</Button>
        <Button>Weekly Timesheet</Button>
        <Button>Approval Queue</Button>
        <Button>Manager</Button>
      </SidebarContent>
      <SidebarFooter></SidebarFooter>
    </div>
  );
}
