import React from "react";

const Pagination = ({ pagination, onPageChange }) => {
  const page = pagination?.page ?? 1;
  const totalPages = pagination?.totalPages ?? 1;
  const total = pagination?.total ?? 0;
  const pageSize = pagination?.pageSize ?? 7;
  const start = total ? (page - 1) * pageSize + 1 : 0;
  const end = Math.min(page * pageSize, total);

  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] px-6 py-4 text-sm text-[var(--text-secondary)]">
      <span>
        Showing{" "}
        <strong className="text-[var(--text-primary)]">
          {start}–{end}
        </strong>{" "}
        of <strong className="text-[var(--text-primary)]">{total}</strong>{" "}
        employees
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="rounded-lg border border-[var(--border-color)] px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span>
          Page {page} of {Math.max(1, totalPages)}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="rounded-lg border border-[var(--border-color)] px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </footer>
  );
};

export default Pagination;
 