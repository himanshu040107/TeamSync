import { ArrowRight, CalendarClock, CircleAlert } from "lucide-react";
import {
  formatDate,
  getPriorityLabel,
  getStatusLabel,
  isOverdue,
} from "../../../admin module/tasks/utils/taskHelpers.jsx";

const priorityClass = {
  high: "bg-[var(--danger)]/10 text-[var(--danger)]",
  medium: "bg-[var(--warning)]/10 text-[var(--warning)]",
  low: "bg-[var(--success)]/10 text-[var(--success)]",
};

const DashboardTasks = ({ taskList, onOpenTasks }) => {
  const tasks = taskList.data?.tasks ?? [];

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] p-5">
        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Recent tasks
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Your latest team activity
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenTasks}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--primary)] transition hover:bg-[var(--primary-soft)]"
        >
          View all <ArrowRight size={15} />
        </button>
      </div>

      {taskList.isPending ? (
        <div className="space-y-3 p-5">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-14 animate-pulse rounded-xl bg-[var(--bg-main)]" />
          ))}
        </div>
      ) : taskList.isError ? (
        <div className="flex items-center gap-2 p-5 text-sm text-[var(--danger)]">
          <CircleAlert size={17} />
          Could not load tasks. Open the task page to try again.
        </div>
      ) : tasks.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-medium text-[var(--text-primary)]">No tasks yet</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Tasks assigned to you will show up here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-color)]">
          {tasks.slice(0, 5).map((task) => (
            <button
              type="button"
              key={task._id}
              onClick={onOpenTasks}
              className="grid w-full gap-3 px-5 py-4 text-left transition hover:bg-[var(--bg-hover)] sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                  {task.title}
                </span>
                <span className="mt-1 block truncate text-xs text-[var(--text-muted)]">
                  {task.description || "No description"}
                </span>
              </span>

              <span className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--bg-card)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
                  {getStatusLabel(task.status)}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityClass[task.priority] || "bg-[var(--bg-card)] text-[var(--text-secondary)]"}`}
                >
                  {getPriorityLabel(task.priority)}
                </span>
              </span>

              <span
                className={`flex items-center gap-1.5 text-xs ${
                  isOverdue(task)
                    ? "text-[var(--danger)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                <CalendarClock size={14} />
                {isOverdue(task) ? "Overdue · " : "Due "}
                {formatDate(task.dueDate)}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default DashboardTasks;
