const ACCENTS = {
  primary: "bg-[var(--primary-soft)] text-[var(--primary)]",
  positive: "bg-[var(--positive-soft)] text-[var(--positive)]",
  tertiary: "bg-[var(--tertiary-soft)] text-[var(--tertiary)]",
  secondary: "bg-[var(--secondary-soft)] text-[var(--secondary)]",
};
const VALUE_COLORS = {
  primary: "text-[var(--primary)]",
  positive: "text-[var(--positive)]",
  tertiary: "text-[var(--tertiary)]",
  secondary: "text-[var(--secondary)]",
};

const StatCard = ({
  title,
  value,
  icon,
  badge,
  accent = "primary",
  badgeTone = "neutral",
  detail,
}) => (
  <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]/30">
    <div className="flex items-start justify-between gap-3">
      <span className={`flex size-12 items-center justify-center rounded-xl ${ACCENTS[accent]}`}>
        {icon}
      </span>
      {badge && (
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            badgeTone === "positive"
              ? "bg-[var(--positive-soft)] text-[var(--positive)]"
              : "bg-[var(--bg-main)] text-[var(--text-muted)]"
          }`}
        >
          {badge}
        </span>
      )}
    </div>
    <p className="mt-5 text-sm font-medium text-[var(--text-secondary)]">
      {title}
    </p>
    <p className={`mt-1 text-4xl font-bold tracking-tight ${VALUE_COLORS[accent]}`}>
      {value}
    </p>
    {detail && (
      <p className="mt-2 text-xs text-[var(--text-muted)]">{detail}</p>
    )}
  </article>
);

export default StatCard;
