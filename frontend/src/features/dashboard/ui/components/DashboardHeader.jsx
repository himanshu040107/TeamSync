import { CalendarDays } from "lucide-react";

const DashboardHeader = ({ employee }) => {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-sm font-medium text-[var(--primary)]">Your workspace</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Good to see you, {employee?.name?.split(" ")[0] || "there"}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          {employee?.role === "admin"
            ? "Here’s what’s happening across your team today."
            : "Here’s what’s happening with your work today."}
        </p>
      </div>
      <div className="flex items-center gap-2 self-start rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-secondary)] sm:self-auto">
        <CalendarDays size={16} className="text-[var(--primary)]" />
        <span>{today}</span>
      </div>
    </header>
  );
};

export default DashboardHeader;
