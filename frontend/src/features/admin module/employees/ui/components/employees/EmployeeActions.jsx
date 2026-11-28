// ============================================
// CREATE A NEW COMPONENT
// components/employees/EmployeeActions.jsx
// ============================================

import { useEffect, useRef, useState } from "react";

import { MoreVertical, Pencil, Trash2, UserX } from "lucide-react";

const EmployeeActions = ({ onEdit, onDelete, onInactive, employee }) => {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef();

  // CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  return (
    <div className={`relative ${open ? "z-20" : ""}`} ref={dropdownRef}>
      {/* BUTTON */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Employee actions"
        aria-expanded={open}
        className="w-10 h-10 rounded-xl hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-muted)]"
      >
        <MoreVertical size={20} className="text-[var(--text-muted)]" />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1.5 shadow-xl shadow-black/10 z-50"
        >
          {/* UPDATE */}
          <button
            onClick={() => {
              onEdit?.();
              setOpen(false);
            }}
            type="button"
            role="menuitem"
            className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            <Pencil size={18} />
            Update Employee
          </button>

          {/* INACTIVE */}
          {employee?.status === "active" ? (
            <button
              onClick={() => {
                onInactive?.();
                setOpen(false);
              }}
              type="button"
              role="menuitem"
              className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-left text-sm font-medium text-[var(--tertiary)] hover:bg-[var(--tertiary-soft)] transition-colors"
            >
              <UserX size={18} />
              Mark Inactive
            </button>
          ) : (
            <button
              onClick={() => {
                onInactive?.();
                setOpen(false);
              }}
              type="button"
              role="menuitem"
              className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-left text-sm font-medium text-[var(--tertiary)] hover:bg-[var(--tertiary-soft)] transition-colors"
            >
              <UserX size={18} />
              Mark Active
            </button>
          )}
          {/* DELETE */}
          <button
            onClick={() => {
              onDelete?.();
              setOpen(false);
            }}
            type="button"
            role="menuitem"
            className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-left text-sm font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors"
          >
            <Trash2 size={18} />
            Delete Employee
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeActions;
