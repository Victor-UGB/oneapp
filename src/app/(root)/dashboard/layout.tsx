import DesktopShell from "@/src/components/shared/layout/desktop/desktop-shell";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DesktopShell>
      <div>{children}</div>
    </DesktopShell>
  );
}
