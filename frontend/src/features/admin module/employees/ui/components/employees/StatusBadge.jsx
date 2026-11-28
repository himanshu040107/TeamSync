const StatusBadge = ({ status }) => {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
        ${
          status === "active"
            ? "bg-[var(--primary-soft)] text-[var(--primary)]"
            : "bg-[var(--danger-soft)] text-[var(--danger)]"
        }`}
    >
      <div className="w-2 h-2 rounded-full bg-current" />

      {status === "active" ? "Active" : "Inactive"}
    </div>
  );
};

export default StatusBadge;
