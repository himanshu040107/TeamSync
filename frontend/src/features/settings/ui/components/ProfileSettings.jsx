import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Save, UserRound } from "lucide-react";
import { updateProfileApi } from "../../api/settingsApi.js";
import { updateEmployeeProfile } from "../../../auth/state/auth/authSlice.jsx";

const ProfileSettings = () => {
  const employee = useSelector((state) => state.auth.employee);
  const dispatch = useDispatch();
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    defaultValues: {
      name: employee?.name ?? "",
      email: employee?.email ?? "",
      bio: employee?.bio ?? "",
    },
  });

  useEffect(() => {
    reset({
      name: employee?.name ?? "",
      email: employee?.email ?? "",
      bio: employee?.bio ?? "",
    });
  }, [employee, reset]);

  const onSubmit = async (profile) => {
    setSaveError("");
    setSaved(false);
    if (!employee?._id) {
      setSaveError("Your employee account could not be identified.");
      return;
    }

    try {
      const updatedEmployee = await updateProfileApi(employee._id, profile);
      dispatch(
        updateEmployeeProfile({
          ...profile,
          ...(updatedEmployee && typeof updatedEmployee === "object"
            ? updatedEmployee
            : {}),
        }),
      );
      setSaved(true);
      reset(profile);
    } catch (error) {
      setSaveError(
        error.response?.data?.message || "Could not save your profile. Please try again.",
      );
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15";

  return (
    <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)] sm:p-6">
      <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <UserRound size={20} />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Profile information</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Update how your details appear in Team Sync.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-[var(--text-secondary)]">
          Full name
          <input
            {...register("name", { required: "Enter your name" })}
            className={inputClass}
            placeholder="Your name"
          />
          {errors.name && (
            <span className="mt-1 block text-xs text-[var(--danger)]">
              {errors.name.message}
            </span>
          )}
        </label>

        <label className="block text-sm font-medium text-[var(--text-secondary)]">
          Email address
          <input
            type="email"
            {...register("email", {
              required: "Enter your email address",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
            className={inputClass}
            placeholder="you@company.com"
          />
          {errors.email && (
            <span className="mt-1 block text-xs text-[var(--danger)]">
              {errors.email.message}
            </span>
          )}
        </label>

        <label className="block text-sm font-medium text-[var(--text-secondary)]">
          About you
          <textarea
            rows={4}
            maxLength={500}
            {...register("bio")}
            className={`${inputClass} resize-y`}
            placeholder="Add a short introduction for your teammates"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] pt-5">
          <div aria-live="polite" className="text-sm">
            {saveError && <span className="text-[var(--danger)]">{saveError}</span>}
            {saved && <span className="text-[var(--success)]">Profile saved.</span>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting || !isDirty}
            className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />
            {isSubmitting ? "Saving..." : "Save profile"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ProfileSettings;
