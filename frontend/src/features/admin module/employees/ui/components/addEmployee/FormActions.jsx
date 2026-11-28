import { UserPlus } from "lucide-react";

const FormActions = ({ isSubmitting = false, onCancel }) => {
  return (
    <div className="flex items-center justify-end gap-5 mt-10">

      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="h-12 rounded-xl border border-[var(--border-color)] px-6 font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] disabled:opacity-60"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-12 items-center gap-2 rounded-xl bg-[var(--primary)] px-6 font-semibold text-white shadow-sm transition hover:bg-[var(--primary-strong)] disabled:cursor-wait disabled:opacity-60"
      >
        <UserPlus size={18} />
        {isSubmitting ? "Creating employee..." : "Create employee"}
      </button>

    </div>
  );
};

export default FormActions;
