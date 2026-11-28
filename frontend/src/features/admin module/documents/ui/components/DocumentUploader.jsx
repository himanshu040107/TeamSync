import { useState } from "react";
import { FileUp, Upload } from "lucide-react";

const DocumentUploader = ({ onFiles, fileInputRef, disabled = false }) => {
  const [isDragging, setIsDragging] = useState(false);

  const sendFiles = (files) => {
    if (files?.length) onFiles(Array.from(files));
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        sendFiles(event.dataTransfer.files);
      }}
      className={`rounded-2xl border border-dashed p-6 text-center transition ${
        isDragging
          ? "border-[var(--primary)] bg-[var(--primary-soft)]"
          : "border-[var(--border-color)] bg-[var(--bg-surface)]"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt,.png,.jpg,.jpeg,.webp"
        className="hidden"
        onChange={(event) => {
          sendFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
        <FileUp size={21} />
      </div>
      <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
        Drop files here to upload
      </p>
      <p className="mt-1 text-xs text-[var(--text-muted)]">
        PDF, Office documents, spreadsheets, images, CSV, or text files
      </p>
      <button
        type="button"
        disabled={disabled}
        onClick={() => fileInputRef.current?.click()}
        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--border-color)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-wait disabled:opacity-60"
      >
        <Upload size={15} />
        {disabled ? "Saving files..." : "Browse files"}
      </button>
    </div>
  );
};

export default DocumentUploader;
