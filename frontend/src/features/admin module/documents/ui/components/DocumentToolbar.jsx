import { Search } from "lucide-react";

const FILTERS = ["All files", "Documents", "Spreadsheets", "PDFs", "Images", "Other"];

const DocumentToolbar = ({ search, onSearchChange, filter, onFilterChange }) => (
  <div className="flex flex-col gap-4 border-b border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 className="text-lg font-semibold text-[var(--text-primary)]">
        File library
      </h2>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Search and browse your uploaded files.
      </p>
    </div>

    <label className="relative block w-full sm:max-w-xs">
      <Search
        size={17}
        aria-hidden="true"
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
      />
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search documents..."
        aria-label="Search documents"
        className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--primary)]"
      />
    </label>

    <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
      {FILTERS.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onFilterChange(item)}
          aria-pressed={filter === item}
          className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition ${
            filter === item
              ? "bg-[var(--primary)] text-white"
              : "bg-[var(--bg-main)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  </div>
);

export default DocumentToolbar;
