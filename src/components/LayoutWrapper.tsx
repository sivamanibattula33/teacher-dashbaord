import SideNavBar from "./SideNavBar";
import TopAppBar from "./TopAppBar";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SideNavBar />
      <main className="ml-64 min-h-screen flex flex-col">
        <TopAppBar />
        {children}
      </main>
    </>
  );
}
