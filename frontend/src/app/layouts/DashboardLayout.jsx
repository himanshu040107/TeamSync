import { Outlet } from "react-router";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import AsideNav from "../../features/dashboard/ui/components/AsideNav";
import TopNav from "../../features/dashboard/ui/components/TopNav";
const DashboardLayout = () => {
  const { mode } = useSelector((store) => store.theme);
  useEffect(() => {
    if (mode === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [mode]);

  return (
    <div className="grid min-h-screen grid-cols-[68px_minmax(0,1fr)] sm:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
      <div className="sticky top-0 h-screen overflow-y-auto px-1.5 py-2 sm:px-3 sm:py-4">
        <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-md)] sm:rounded-[24px] sm:p-4">
          <AsideNav />
        </div>
      </div>
      <div className="flex min-h-screen min-w-0 flex-col gap-4 overflow-x-hidden p-3 sm:p-5">
        <TopNav />
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
