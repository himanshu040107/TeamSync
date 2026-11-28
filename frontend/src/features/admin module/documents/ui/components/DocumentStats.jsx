import { FileStack, FileText, HardDrive, Image } from "lucide-react";

const formatStorage = (bytes) => {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), 3);
  return `${(bytes / 1024 ** power).toFixed(power === 0 ? 0 : 1)} ${units[power]}`;
};

const DocumentStats = ({ documents }) => {
  const totalSize = documents.reduce((total, document) => total + document.size, 0);
  const pdfCount = documents.filter((document) => document.type === "application/pdf").length;
  const imageCount = documents.filter((document) => document.type.startsWith("image/")).length;
  const stats = [
    {
      label: "Total files",
      value: documents.length,
      icon: FileStack,
      tone: "bg-[var(--primary-soft)] text-[var(--primary)]",
    },
    {
      label: "PDF files",
      value: pdfCount,
      icon: FileText,
      tone: "bg-[var(--tertiary-soft)] text-[var(--tertiary)]",
    },
    {
      label: "Images",
      value: imageCount,
      icon: Image,
      tone: "bg-[var(--secondary-soft)] text-[var(--secondary)]",
    },
    {
      label: "Storage used",
      value: formatStorage(totalSize),
      icon: HardDrive,
      tone: "bg-[var(--success)]/10 text-[var(--success)]",
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <article
          key={label}
          className="flex items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-md)]"
        >
          <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
            <Icon size={20} />
          </span>
          <span>
            <span className="block text-xs text-[var(--text-muted)]">{label}</span>
            <span className="mt-1 block text-xl font-bold text-[var(--text-primary)]">
              {value}
            </span>
          </span>
        </article>
      ))}
    </section>
  );
};

export default DocumentStats;
