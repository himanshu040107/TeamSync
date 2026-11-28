import {
  Download,
  File,
  FileImage,
  FileSpreadsheet,
  FileText,
  Trash2,
} from "lucide-react";

const formatFileSize = (bytes) => {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), 3);
  return `${(bytes / 1024 ** power).toFixed(power === 0 ? 0 : 1)} ${units[power]}`;
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const getFileIcon = (document) => {
  if (document.type.startsWith("image/")) return FileImage;
  if (document.type === "application/pdf" || document.type.startsWith("text/")) {
    return FileText;
  }
  if (/spreadsheet|excel|csv/.test(document.type + document.name.toLowerCase())) {
    return FileSpreadsheet;
  }
  return File;
};

const canPreview = (type) =>
  type === "application/pdf" || type.startsWith("image/") || type.startsWith("text/");

const DocumentCard = ({ document, onDelete }) => {
  const Icon = getFileIcon(document);

  const download = () => {
    const url = URL.createObjectURL(document.blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = document.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const preview = () => {
    const url = URL.createObjectURL(document.blob);
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  return (
    <article className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-md)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]/50">
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <Icon size={22} />
        </div>
        <button
          type="button"
          aria-label={`Delete ${document.name}`}
          onClick={() => onDelete(document)}
          className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <h3 className="mt-4 truncate text-sm font-semibold text-[var(--text-primary)]" title={document.name}>
        {document.name}
      </h3>
      <p className="mt-1 text-xs text-[var(--text-muted)]">
        {formatFileSize(document.size)} · {formatDate(document.uploadedAt)}
      </p>

      <div className="mt-4 flex gap-2 border-t border-[var(--border-color)] pt-3">
        {canPreview(document.type) && (
          <button
            type="button"
            onClick={preview}
            className="flex-1 rounded-lg px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)]"
          >
            Preview
          </button>
        )}
        <button
          type="button"
          onClick={download}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--primary-soft)] px-3 py-2 text-xs font-semibold text-[var(--primary)] transition hover:brightness-95"
        >
          <Download size={14} /> Download
        </button>
      </div>
    </article>
  );
};

export default DocumentCard;
