import { useSelector } from "react-redux";
import {
  adminNavigation,
  employeeNavigation,
} from "../../../../app/constants/navigation.jsx";
import NavigationTab from "./NavigationTab.jsx";
import TeamSyncLogo from "./TeamSyncLogo.jsx";

const AsideNav = () => {
  const employee = useSelector((state) => state.auth.employee);
  const navigation =
    employee?.role === "admin" ? adminNavigation : employeeNavigation;

  return (
    <aside className="flex h-full flex-col bg-[var(--bg-surface)]">
      <TeamSyncLogo />

      <div className="my-5 h-px bg-gradient-to-r from-[var(--primary)]/50 via-[var(--border-color)] to-transparent" />

      <nav aria-label="Main navigation" className="flex flex-col gap-1.5">
        {navigation.map((item) => (
          <NavigationTab
            key={item.path}
            path={item.path}
            title={item.title}
            Icon={item.Icon}
          />
        ))}
      </nav>
    </aside>
  );
};

export default AsideNav;
