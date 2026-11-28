import { NavLink } from "react-router";

const NavigationTab = ({ Icon, path, title }) => (
  <NavLink
    to={path}
    end={path === "/home"}
    title={title}
    aria-label={title}
    className={({ isActive }) =>
      `group flex items-center justify-center gap-1 rounded-2xl px-1 py-2 text-sm font-semibold transition duration-200 sm:justify-start sm:gap-3 sm:px-3 sm:py-2.5 ${
        isActive
          ? "bg-[var(--primary-soft)] text-[var(--primary)] shadow-sm shadow-[var(--primary)]/10"
          : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
      }`
    }
  >
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-main)] text-[var(--primary)]/75 transition group-hover:bg-[var(--primary-soft)] group-hover:text-[var(--primary)] sm:size-11 sm:rounded-[14px]">
      {Icon}
    </span>
    <span className="hidden sm:inline">{title}</span>
  </NavLink>
);

export default NavigationTab;
