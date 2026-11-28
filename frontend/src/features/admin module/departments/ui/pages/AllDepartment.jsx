import React, { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useEmployees } from "../../../employees/hooks/useEmployees";
import { assignEmployeeToDepartmentApi } from "../../api/departmentApi";
import { useDepartment } from "../../hooks/useDepartment";
import {
  Building2,
  Search,
  Users,
  UserRound,
  CalendarDays,
  RefreshCw,
  Plus,
  Mail,
  X,
  UserPlus,
} from "lucide-react";

const AllDepartment = () => {
  const {
    data,
    isPending,
    isError,
    error,
    analytics,
    navigate,
  } = useDepartment();
  const { data: employeeData, isPending: isEmployeesPending } = useEmployees();
  const queryClient = useQueryClient();
  const employees = employeeData?.employees ?? [];

  const [search, setSearch] = useState("");
  const [assignDepartment, setAssignDepartment] = useState(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [isAssigning, setIsAssigning] = useState(false);
  const [assignError, setAssignError] = useState("");

  const departments = Array.isArray(data) ? data : [];

  const filteredDepartments = useMemo(() => {
    const query = search.toLowerCase().trim();

    return departments.filter((department) => {
      const name = department.name || "";
      const description = department.description || "";
      const managerName = department.manager?.name || "";

      return (
        name.toLowerCase().includes(query) ||
        description.toLowerCase().includes(query) ||
        managerName.toLowerCase().includes(query)
      );
    });
  }, [departments, search]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const cardClass =
    "rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]";

  const buttonClass =
    "flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition";

  const analyticsById = new Map(
    (analytics ?? []).map((item) => [item._id, item]),
  );
  const totalAssignedEmployees = (analytics ?? []).reduce(
    (total, item) => total + (item.totalEmployees ?? item.employees?.length ?? 0),
    0,
  );
  const assignedManagerCount = departments.filter(
    (department) => department.manager?.name,
  ).length;
  const alreadyAssignedIds = new Set(
    (assignDepartment?.employees ?? []).map((employee) =>
      typeof employee === "string" ? employee : employee._id,
    ),
  );
  const availableEmployees = employees.filter(
    (employee) => !alreadyAssignedIds.has(employee._id),
  );

  const handleAssignEmployee = async (event) => {
    event.preventDefault();
    if (!assignDepartment || !selectedEmployeeId) return;

    setAssignError("");
    setIsAssigning(true);
    try {
      await assignEmployeeToDepartmentApi(
        assignDepartment._id,
        selectedEmployeeId,
      );
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["department"] }),
        queryClient.invalidateQueries({ queryKey: ["department-analytics"] }),
      ]);
      setAssignDepartment(null);
      setSelectedEmployeeId("");
    } catch (requestError) {
      setAssignError(
        requestError.response?.data?.message ||
          "Could not assign this employee. Please try again.",
      );
    } finally {
      setIsAssigning(false);
    }
  };

  if (isPending) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] p-6 text-[var(--text-primary)]">
        <div className="mx-auto max-w-7xl">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-[var(--bg-card)]" />
          <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-[var(--bg-card)]" />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className={`${cardClass} animate-pulse p-5`}>
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-xl bg-[var(--bg-card)]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 rounded bg-[var(--bg-card)]" />
                    <div className="h-3 w-24 rounded bg-[var(--bg-card)]" />
                  </div>
                </div>
                <div className="mt-6 h-3 rounded bg-[var(--bg-card)]" />
                <div className="mt-3 h-3 w-2/3 rounded bg-[var(--bg-card)]" />
                <div className="mt-6 h-16 rounded-xl bg-[var(--bg-card)]" />
                <div className="mt-5 flex gap-3">
                  <div className="h-10 flex-1 rounded-xl bg-[var(--bg-card)]" />
                  <div className="h-10 flex-1 rounded-xl bg-[var(--bg-card)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] p-6 text-[var(--text-primary)]">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
          <h1 className="text-xl font-semibold">Could not load departments</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {error?.response?.data?.message ||
              error?.message ||
              "Please try again in a moment."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <span>Admin</span>
              <span>/</span>
              <span className="text-[var(--tertiary)]">Departments</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              All Departments
            </h1>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Manage departments, assigned managers, and team members.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/home/departments")}
            className={`${buttonClass} bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-sm hover:bg-[var(--primary-strong)]`}
          >
            <Plus size={18} />
            Add Department
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className={`${cardClass} flex items-center gap-4 p-5`}>
            <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--tertiary)]/15 text-[var(--tertiary)]">
              <Building2 size={23} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-muted)]">
                Total Departments
              </p>
              <h2 className="mt-1 text-2xl font-bold">
                {departments.length.toString().padStart(2, "0")}
              </h2>
            </div>
          </div>

          <div className={`${cardClass} flex items-center gap-4 p-5`}>
            <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--success)]/10 text-[var(--success)]">
              <Users size={23} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-muted)]">
                Assigned Employees
              </p>
              <h2 className="mt-1 text-2xl font-bold">
                {analytics?.length
                  ? totalAssignedEmployees
                  : departments.reduce(
                      (total, department) =>
                        total + (department.employees?.length || 0),
                      0,
                    )}
              </h2>
            </div>
          </div>

          <div className={`${cardClass} flex items-center gap-4 p-5`}>
              <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <UserRound size={23} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-muted)]">
                Assigned Managers
              </p>
              <h2 className="mt-1 text-2xl font-bold">
                {
                  assignedManagerCount
                }
              </h2>
            </div>
          </div>
        </div>

        {/* Search and Results */}
        <section className={cardClass}>
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-color)] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">Department Directory</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Browse and manage your organization.
              </p>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search departments..."
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] py-3 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--tertiary)]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 px-5 pt-5">
            <p className="text-sm text-[var(--text-muted)]">
              Showing{" "}
              <span className="font-semibold text-[var(--text-primary)]">
                {filteredDepartments.length}
              </span>{" "}
              departments
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="flex items-center gap-2 text-xs text-[var(--text-muted)] transition hover:text-[var(--tertiary)]"
            >
              <RefreshCw size={14} />
              Clear search
            </button>
          </div>

          {/* Department Cards */}
          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 2xl:grid-cols-3">
            {filteredDepartments.map((department, index) => (
              <article
                key={department._id}
                className="group flex min-w-0 flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] p-5 transition duration-200 hover:-translate-y-1 hover:border-[var(--tertiary)]/60 hover:shadow-[var(--shadow-md)]"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--tertiary)]/15 text-[var(--tertiary)] transition group-hover:bg-[var(--tertiary)]/25">
                      <Building2 size={23} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-semibold">
                        {department.name}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        Department #{index + 1}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
                    {analyticsById.get(department._id)?.totalEmployees ??
                      department.employees?.length ??
                      0} members
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 min-h-[60px] text-sm leading-6 text-[var(--text-muted)]">
                  {department.description ||
                    "No description provided for this department."}
                </p>

                {/* Manager */}
                <div className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Department Manager
                  </p>

                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--tertiary)]/15 text-sm font-semibold text-[var(--tertiary)]">
                      {getInitials(department.manager?.name || "NA")}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {department.manager?.name || "Not assigned"}
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-[var(--text-muted)]">
                        <Mail size={12} className="shrink-0" />
                        {department.manager?.email || "No email available"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    Created {formatDate(department.createdAt)}
                  </span>

                  <span className="flex items-center gap-1 text-[var(--success)]">
                    <span className="size-1.5 rounded-full bg-[var(--success)]" />
                    Active
                  </span>
                </div>

                <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setAssignDepartment(department);
                      setSelectedEmployeeId("");
                      setAssignError("");
                    }}
                    className={`${buttonClass} w-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--tertiary)] hover:bg-[var(--tertiary)]/10 hover:text-[var(--tertiary)]`}
                  >
                    <UserPlus size={15} />
                    Assign employee
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredDepartments.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[var(--bg-card)] text-[var(--text-muted)]">
                <Building2 size={30} />
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                No departments found
              </h3>

              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {search
                  ? "Try searching with a different department name."
                  : "Your departments will appear here."}
              </p>
            </div>
          )}

          <div className="border-t border-[var(--border-color)] px-5 py-4 text-xs text-[var(--text-muted)]">
            Showing {filteredDepartments.length} of {departments.length}{" "}
            departments
          </div>
        </section>

        {assignDepartment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-lg rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-md)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Assign Employee</h2>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Add a team member to {assignDepartment.name}.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setAssignDepartment(null)}
                  className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAssignEmployee} className="mt-6">
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Employee
                </label>
                <select
                  required
                  value={selectedEmployeeId}
                  onChange={(event) => setSelectedEmployeeId(event.target.value)}
                  disabled={isEmployeesPending || isAssigning}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--tertiary)]"
                >
                  <option value="">
                    {isEmployeesPending ? "Loading employees..." : "Select employee"}
                  </option>
                  {availableEmployees.map((employee) => (
                      <option key={employee._id} value={employee._id}>
                        {employee.name} — {employee.email}
                      </option>
                  ))}
                </select>

                {!isEmployeesPending && availableEmployees.length === 0 && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    All available employees are already assigned to this department.
                  </p>
                )}

                {assignError && (
                  <p role="alert" className="mt-3 text-sm text-[var(--danger)]">
                    {assignError}
                  </p>
                )}

                <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAssignDepartment(null)}
                  className={`${buttonClass} border border-[var(--border-color)]`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!selectedEmployeeId || isAssigning}
                  className={`${buttonClass} bg-[var(--primary)] text-white transition hover:bg-[var(--primary-strong)] disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {isAssigning ? "Assigning..." : "Assign employee"}
                </button>
              </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllDepartment;
