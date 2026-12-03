import { SidebarInset, SidebarProvider } from "../../ui/sidebar";
import DesktopNavbar from "./desktop-navbar";
import DesktopSidebar from "./desktop-sidebar";

interface DesktopShellProps {
  children: React.ReactNode;
}

export default function DesktopShell({ children }: DesktopShellProps) {
  return (
    <SidebarProvider>
      <div className="flex h-svh w-full overflow-hidden">
        <div className="hidden lg:block">
          <DesktopSidebar></DesktopSidebar>
        </div>
        <SidebarInset className="flex flex-1 flex-col overflow-hidden min-w-0">
          <div className="hidden lg:block">
            <DesktopNavbar></DesktopNavbar>
          </div>
          <main className="flex-1 overflow-y-auto w-full relative">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
