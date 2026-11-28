import { FileStack, Upload } from "lucide-react";

const DocumentsHeader = ({ onUpload }) => (
  <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div>
      <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
        <span>Workspace</span>
        <span>/</span>
        <span className="text-[var(--primary)]">Documents</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <FileStack size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Documents
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Keep your work files organized in one place.
          </p>
        </div>
      </div>
    </div>

    <button
      type="button"
      onClick={onUpload}
      className="flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-strong)]"
    >
      <Upload size={17} />
      Upload documents
    </button>
  </header>
);

export default DocumentsHeader;
