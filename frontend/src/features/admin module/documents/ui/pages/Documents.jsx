import { useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { AlertCircle, FileStack, LoaderCircle } from "lucide-react";
import { useDocuments } from "../../hooks/useDocuments.js";
import { getDocumentCategory } from "../../utils/documentHelpers.js";
import DocumentsHeader from "../components/DocumentsHeader.jsx";
import DocumentStats from "../components/DocumentStats.jsx";
import DocumentUploader from "../components/DocumentUploader.jsx";
import DocumentToolbar from "../components/DocumentToolbar.jsx";
import DocumentCard from "../components/DocumentCard.jsx";

const Documents = () => {
  const employee = useSelector((state) => state.auth.employee);
  const ownerId = employee?._id;
  const fileInputRef = useRef(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All files");
  const [actionError, setActionError] = useState("");
  const { documentsQuery, uploadMutation, deleteMutation } = useDocuments(ownerId);
  const documents = documentsQuery.data ?? [];

  const filteredDocuments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return documents.filter((document) => {
      const matchesSearch =
        !query || document.name.toLowerCase().includes(query);
      const matchesFilter =
        filter === "All files" || getDocumentCategory(document) === filter;
      return matchesSearch && matchesFilter;
    });
  }, [documents, search, filter]);

  const handleUpload = async (files) => {
    setActionError("");
    try {
      await uploadMutation.mutateAsync(files);
    } catch (error) {
      setActionError(
        error.message || "Could not store these files in this browser.",
      );
    }
  };

  const handleDelete = async (document) => {
    const confirmed = window.confirm(`Delete “${document.name}” from this browser?`);
    if (!confirmed) return;

    setActionError("");
    try {
      await deleteMutation.mutateAsync(document.id);
    } catch (error) {
      setActionError(error.message || "Could not delete this document.");
    }
  };

  return (
    <main className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <DocumentsHeader onUpload={() => fileInputRef.current?.click()} />

        <div className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)]/50 px-4 py-3 text-xs text-[var(--text-secondary)]">
          Documents are stored in this browser on this device. They aren’t shared with other team members.
        </div>

        {!ownerId ? (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--text-muted)]">
            Sign in again to open your document library.
          </div>
        ) : documentsQuery.isPending ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]"
              />
            ))}
          </div>
        ) : documentsQuery.isError ? (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--danger)]"
          >
            <AlertCircle size={18} />
            {documentsQuery.error?.message || "Could not open the document library."}
          </div>
        ) : (
          <DocumentStats documents={documents} />
        )}

        <DocumentUploader
          fileInputRef={fileInputRef}
          onFiles={handleUpload}
          disabled={uploadMutation.isPending || !ownerId}
        />

        {actionError && (
          <p role="alert" className="flex items-center gap-2 text-sm text-[var(--danger)]">
            <AlertCircle size={16} /> {actionError}
          </p>
        )}

        <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
          <DocumentToolbar
            search={search}
            onSearchChange={setSearch}
            filter={filter}
            onFilterChange={setFilter}
          />

          {uploadMutation.isPending && (
            <div className="flex items-center gap-2 border-b border-[var(--border-color)] px-5 py-3 text-xs text-[var(--text-muted)]">
              <LoaderCircle size={15} className="animate-spin" />
              Saving files in this browser...
            </div>
          )}

          {!ownerId || documentsQuery.isPending ? (
            <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-48 animate-pulse rounded-xl bg-[var(--bg-main)]" />
              ))}
            </div>
          ) : filteredDocuments.length > 0 ? (
            <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredDocuments.map((document) => (
                <DocumentCard
                  key={document.id}
                  document={document}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[var(--bg-card)] text-[var(--text-muted)]">
                <FileStack size={26} />
              </div>
              <h2 className="mt-4 font-semibold text-[var(--text-primary)]">
                {search || filter !== "All files"
                  ? "No matching files"
                  : "Your library is empty"}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {search || filter !== "All files"
                  ? "Try another search or file type."
                  : "Upload a document to get started."}
              </p>
            </div>
          )}

          <div className="border-t border-[var(--border-color)] px-5 py-3 text-xs text-[var(--text-muted)]">
            Showing {filteredDocuments.length} of {documents.length} files
          </div>
        </section>
      </div>
    </main>
  );
};

export default Documents;
