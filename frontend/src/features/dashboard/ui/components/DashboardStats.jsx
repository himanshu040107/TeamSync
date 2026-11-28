import {
  Activity,
  Building2,
  CheckCheck,
  ClipboardList,
  Users,
} from "lucide-react";
import { parseAnalytics } from "../../../admin module/tasks/utils/taskHelpers.jsx";

const StatCard = ({ label, value, detail, icon: Icon, tone }) => (
  <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)]">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-[var(--text-muted)]">{label}</p>
        <p className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
          {value}
        </p>
      </div>
      <div className={`flex size-11 items-center justify-center rounded-xl ${tone}`}>
        <Icon size={21} />
      </div>
    </div>
    <p className="mt-3 text-xs text-[var(--text-muted)]">{detail}</p>
  </article>
);

const LoadingCard = () => (
  <div className="h-36 animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]" />
);

const DashboardStats = ({ isAdmin, data }) => {
  const analytics = parseAnalytics(data.taskAnalytics.data);
  const analyticsPending = data.taskAnalytics.isPending;

  if (
    analyticsPending ||
    (isAdmin &&
      (data.totalEmployees.isPending ||
        data.activeEmployees.isPending ||
        data.departments.isPending))
  ) {
    return (
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => <LoadingCard key={item} />)}
      </section>
    );
  }

  const cards = isAdmin
    ? [
        {
          label: "Team members",
          value: data.totalEmployees.data?.pagination?.total ?? 0,
          detail: "People in your organization",
          icon: Users,
          tone: "bg-[var(--primary-soft)] text-[var(--primary)]",
        },
        {
          label: "Active employees",
          value: data.activeEmployees.data?.pagination?.total ?? 0,
          detail: "Currently active accounts",
          icon: Activity,
          tone: "bg-[var(--success)]/10 text-[var(--success)]",
        },
        {
          label: "Departments",
          value: data.departments.data?.length ?? "—",
          detail: "Organized teams",
          icon: Building2,
          tone: "bg-[var(--tertiary-soft)] text-[var(--tertiary)]",
        },
        {
          label: "Open tasks",
          value: Math.max(analytics.total - analytics.completed, 0),
          detail: `${analytics.byStatus["in-progress"] || 0} in progress`,
          icon: ClipboardList,
          tone: "bg-[var(--secondary-soft)] text-[var(--secondary)]",
        },
      ]
    : [
        {
          label: "My tasks",
          value: analytics.total,
          detail: "Tasks assigned to you",
          icon: ClipboardList,
          tone: "bg-[var(--primary-soft)] text-[var(--primary)]",
        },
        {
          label: "To do",
          value: analytics.byStatus.todo || 0,
          detail: "Ready to get started",
          icon: Activity,
          tone: "bg-[var(--tertiary-soft)] text-[var(--tertiary)]",
        },
        {
          label: "In progress",
          value: analytics.byStatus["in-progress"] || 0,
          detail: "Tasks you’re working on",
          icon: ClipboardList,
          tone: "bg-[var(--secondary-soft)] text-[var(--secondary)]",
        },
        {
          label: "Completed",
          value: analytics.completed,
          detail: "Tasks finished",
          icon: CheckCheck,
          tone: "bg-[var(--success)]/10 text-[var(--success)]",
        },
      ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => <StatCard key={card.label} {...card} />)}
    </section>
  );
};

export default DashboardStats;
