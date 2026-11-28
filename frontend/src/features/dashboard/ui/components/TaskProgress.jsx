import { ArrowRight } from "lucide-react";
import { parseAnalytics } from "../../../admin module/tasks/utils/taskHelpers.jsx";

const TaskProgress = ({ analytics, isPending, onOpenTasks }) => {
  const { total, completed, byStatus } = parseAnalytics(analytics);
  const completion = total ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="h-fit self-start rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[var(--text-primary)]">
            Task progress
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {isPending ? "Loading progress..." : `${completed} of ${total} completed`}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenTasks}
          aria-label="Open tasks"
          className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--primary)]"
        >
          <ArrowRight size={17} />
        </button>
      </div>

      <div className="mt-5 flex items-center gap-5">
        <div
          className="size-24 shrink-0 rounded-full p-2"
          style={{
            background: `conic-gradient(var(--success) ${completion}%, var(--bg-main) ${completion}% 100%)`,
          }}
          role="progressbar"
          aria-label="Task completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completion}
        >
          <div className="flex size-full items-center justify-center rounded-full bg-[var(--bg-surface)] text-xl font-bold text-[var(--text-primary)]">
            {isPending ? "—" : `${completion}%`}
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-[var(--text-secondary)]">
              <span className="size-2 rounded-full bg-[var(--bg-card)]" />
              To do
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {byStatus.todo || 0}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-[var(--text-secondary)]">
              <span className="size-2 rounded-full bg-[var(--tertiary)]" />
              In progress
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {byStatus["in-progress"] || 0}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-[var(--text-secondary)]">
              <span className="size-2 rounded-full bg-[var(--success)]" />
              Completed
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {completed}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaskProgress;
