import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save } from "lucide-react";
import { updateEmployee } from "../../api/employeeApis.jsx";

const EditEmployee = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const employee = state?.employee;
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      department: employee?.department ?? "",
      role: employee?.role ?? "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitError("");
    try {
      await updateEmployee(id, data);
      await queryClient.invalidateQueries({ queryKey: ["employees"] });
      navigate("/home/employee");
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "Could not update employee. Please try again.",
      );
    }
  };

  if (!employee) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] p-8">
        <p className="text-[var(--text-primary)]">
          Employee details are unavailable. Open the employee actions menu again to edit this employee.
        </p>
        <button
          type="button"
          onClick={() => navigate("/home/employee")}
          className="mt-4 rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white"
        >
          Back to employees
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-8">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => navigate("/home/employee")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={18} />
          Back to employees
        </button>

        <div className="mb-8">
          <p className="text-sm text-[var(--text-muted)]">Update employee</p>
          <h1 className="mt-2 text-4xl font-bold text-[var(--text-primary)]">
            {employee.name}
          </h1>
          <p className="mt-2 text-[var(--text-secondary)]">{employee.email}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8">
            <h2 className="border-b border-[var(--border-color)] pb-5 text-2xl font-bold text-[var(--text-primary)]">
              Employment Details
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-[var(--text-secondary)]">
                Department
                <select
                  {...register("department", { required: "Select a department" })}
                  className="mt-2 h-14 w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-5 text-base text-[var(--text-primary)] outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                >
                  <option value="">Select Department</option>
                  <option value="developer">Developer</option>
                  <option value="administrative">Administrative</option>
                  <option value="security">Security</option>
                  <option value="management">Management</option>
                </select>
              </label>

              <label className="block text-sm font-semibold text-[var(--text-secondary)]">
                Role
                <select
                  {...register("role", { required: "Select a role" })}
                  className="mt-2 h-14 w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-5 text-base text-[var(--text-primary)] outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                >
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="employee">Employee</option>
                </select>
              </label>
            </div>

            {submitError && (
              <p role="alert" className="mt-5 text-sm font-medium text-[var(--danger)]">
                {submitError}
              </p>
            )}

            <div className="mt-8 flex justify-end gap-3 border-t border-[var(--border-color)] pt-6">
              <button
                type="button"
                onClick={() => navigate("/home/employee")}
                className="rounded-xl border border-[var(--border-color)] px-5 py-3 font-semibold text-[var(--text-primary)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={18} />
                {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployee;
