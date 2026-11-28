import { useSelector } from "react-redux";
import {
  CalendarDays,
  CalendarCheck2,
  Clock3,
  LogIn,
  LogOut,
  Timer,
} from "lucide-react";
import { useAttendance } from "../../hooks/useAttendance.js";

const formatTime = (value) =>
  value
    ? new Date(value).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })
    : "—";

const formatDuration = (milliseconds) => {
  const totalMinutes = Math.floor(milliseconds / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${String(minutes).padStart(2, "0")}m`;
};

const StatCard = ({ icon: Icon, label, value, detail, accent = "primary" }) => (
  <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-md)] sm:p-5">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-[var(--text-muted)]">{label}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {value}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">{detail}</p>
      </div>
      <span
        className={`flex size-10 items-center justify-center rounded-xl ${
          accent === "green"
            ? "bg-[var(--positive-soft)] text-[var(--positive)]"
            : "bg-[var(--primary-soft)] text-[var(--primary)]"
        }`}
      >
        <Icon size={19} />
      </span>
    </div>
  </article>
);

const Attendance = () => {
  const employee = useSelector((state) => state.auth.employee);
  const {
    today,
    history,
    workedDays,
    elapsedMs,
    clockIn,
    clockOut,
  } = useAttendance(employee?._id);
  const isClockedIn = Boolean(today?.clockIn && !today?.clockOut);
  const isComplete = Boolean(today?.clockIn && today?.clockOut);

  return (
    <main className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <span>Workspace</span><span>/</span>
              <span className="text-[var(--primary)]">Attendance</span>
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Attendance
            </h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Keep track of your workday and attendance history.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)]">
            <CalendarDays size={17} className="text-[var(--primary)]" />
            {new Date().toLocaleDateString([], {
              weekday: "long", month: "long", day: "numeric",
            })}
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            icon={CalendarCheck2}
            label="Days recorded"
            value={workedDays}
            detail="Since you started tracking here"
            accent="green"
          />
          <StatCard
            icon={Clock3}
            label="Clocked in"
            value={formatTime(today?.clockIn)}
            detail={today?.clockIn ? "Today's start time" : "No clock-in recorded today"}
          />
          <StatCard
            icon={Timer}
            label="Time at work today"
            value={today?.clockIn ? formatDuration(elapsedMs) : "—"}
            detail={isClockedIn ? "Your workday is in progress" : "Updates while you are clocked in"}
            accent="green"
          />
        </section>

        <section className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)] sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Today’s workday</h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {isClockedIn
                    ? "You’re clocked in. Remember to clock out when you finish."
                    : isComplete
                      ? "Your attendance for today is complete."
                      : "Clock in when you start your day."}
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isClockedIn
                  ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                  : isComplete
                    ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                    : "bg-[var(--bg-hover)] text-[var(--text-muted)]"
              }`}>
                {isClockedIn ? "In progress" : isComplete ? "Completed" : "Not started"}
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                  <LogIn size={15} className="text-[var(--positive)]" /> Clock in
                </div>
                <p className="mt-3 text-xl font-semibold">{formatTime(today?.clockIn)}</p>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                  <LogOut size={15} className="text-[var(--primary)]" /> Clock out
                </div>
                <p className="mt-3 text-xl font-semibold">{formatTime(today?.clockOut)}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-color)] pt-5">
              <p className="text-sm text-[var(--text-muted)]">
                Work time today <span className="ml-2 font-semibold text-[var(--text-primary)]">{today?.clockIn ? formatDuration(elapsedMs) : "—"}</span>
              </p>
              <button
                type="button"
                onClick={isClockedIn ? clockOut : clockIn}
                disabled={isComplete}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isClockedIn ? <LogOut size={16} /> : <LogIn size={16} />}
                {isClockedIn ? "Clock out" : isComplete ? "Day completed" : "Clock in"}
              </button>
            </div>
            <p className="mt-4 text-xs leading-5 text-[var(--text-muted)]">
              Attendance entries are saved in this browser for this account.
            </p>
          </article>

          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)] sm:p-6">
            <h2 className="text-lg font-semibold">Recent attendance</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Your latest recorded workdays</p>
            <div className="mt-4 max-h-[360px] space-y-2 overflow-y-auto">
              {history.length ? history.slice(0, 8).map((entry) => (
                <div key={entry.date} className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-main)] px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                      {new Date(`${entry.date}T12:00:00`).toLocaleDateString([], {
                        weekday: "short", month: "short", day: "numeric",
                      })}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {formatTime(entry.clockIn)} – {formatTime(entry.clockOut)}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)]">
                    {entry.clockOut
                      ? formatDuration(new Date(entry.clockOut) - new Date(entry.clockIn))
                      : "In progress"}
                  </span>
                </div>
              )) : (
                <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] p-5 text-center">
                  <CalendarDays size={24} className="text-[var(--text-muted)]" />
                  <p className="mt-3 text-sm font-medium">No attendance yet</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">Your clock-ins will appear here.</p>
                </div>
              )}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
};

export default Attendance;
