import { useAuth } from "../../hooks/useAuth";
import TeamSyncLogo from "../../../dashboard/ui/components/TeamSyncLogo.jsx";
import LightfallBackground from "../../../../shared/ui/LightfallBackground.jsx";
import DemoCredentials from "../components/DemoCredentials.jsx";

const getStrength = (password = "") => {
  let strength = 0;
  if (password.length >= 8) strength += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength += 1;
  if (/\d/.test(password)) strength += 1;
  if (/[^A-Za-z0-9]/.test(password)) strength += 1;
  return strength;
};

const strengthLabels = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const labelClass =
  "block pl-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#cbc4d2]";
const inputClass =
  "h-12 w-full rounded-lg border bg-[#0f0d13] px-4 text-base text-[#e6e0e9] outline-none transition placeholder:text-[#494551] focus:border-transparent focus:ring-2 focus:ring-[#cfbcff]";
const errorClass = "pl-1 text-xs text-[#ffb4ab]";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    watch,
    errors,
    isSubmitting,
    authError,
    onRegisterSubmit,
    navigate,
  } = useAuth();
  const password = watch("password") || "";
  const strength = getStrength(password);
  const borderClass = (field) =>
    errors[field] ? "border-[#ffb4ab]" : "border-[#2d2b31]";

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#141218] px-4 py-10 text-[#e6e0e9]">
      <LightfallBackground />

      <section className="relative z-[1] w-full max-w-[500px]">
        <div className="rounded-2xl border border-[#2d2b31] bg-[#1e1c21] p-6 shadow-2xl shadow-black/40 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <TeamSyncLogo centered />
            <h1 className="mt-6 text-[28px] font-semibold leading-9 tracking-[-0.01em]">
              Create your account
            </h1>
            <p className="mt-1 text-base text-[#cbc4d2]">
              Join your TeamSync workspace
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onRegisterSubmit)}
            noValidate
            className="mt-8 space-y-5"
          >
            {authError && (
              <div
                role="alert"
                className="rounded-lg border border-[#ffb4ab]/30 bg-[#ffb4ab]/10 px-4 py-3 text-sm text-[#ffb4ab]"
              >
                {authError}
                {authError.includes("already exists") && (
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="ml-1 font-semibold underline underline-offset-2"
                  >
                    Sign in
                  </button>
                )}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="name" className={labelClass}>Full name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.name)}
                className={`${inputClass} ${borderClass("name")}`}
                {...register("name", {
                  required: "Full name is required",
                  setValueAs: (value) => value.trim().replace(/\s+/g, " "),
                  validate: (value) => value.trim().length >= 2 || "Name must be at least 2 characters",
                })}
              />
              {errors.name && <p role="alert" className={errorClass}>{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className={labelClass}>Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                aria-invalid={Boolean(errors.email)}
                className={`${inputClass} ${borderClass("email")}`}
                {...register("email", {
                  required: "Email is required",
                  setValueAs: (value) => value.trim().toLowerCase(),
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && <p role="alert" className={errorClass}>{errors.email.message}</p>}
            </div>

            <div>
              <div className="space-y-2">
                <label htmlFor="password" className={labelClass}>Password</label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  aria-invalid={Boolean(errors.password)}
                  className={`${inputClass} ${borderClass("password")}`}
                  {...register("password", {
                    required: "Password is required",
                    validate: (value) => value.trim().length > 0 || "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                />
                {errors.password && <p role="alert" className={errorClass}>{errors.password.message}</p>}
              </div>
              <div className="mt-3" aria-live="polite">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        password && level <= strength ? "bg-[#cfbcff]" : "bg-[#494551]/30"
                      }`}
                    />
                  ))}
                </div>
                {password && (
                  <p className="mt-1 text-xs text-[#cfbcff]">
                    {strengthLabels[strength]}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="terms" className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#cbc4d2]">
                <input
                  id="terms"
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0 rounded border border-[#494551] bg-[#0f0d13] accent-[#cfbcff] focus:ring-2 focus:ring-[#cfbcff]"
                  {...register("terms", {
                    required: "You must accept the terms to continue",
                  })}
                />
                <span>I agree to the workspace terms and privacy policy.</span>
              </label>
              {errors.terms && <p role="alert" className={`mt-1 ${errorClass}`}>{errors.terms.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-14 w-full items-center justify-center rounded-lg bg-[#6750a4] px-4 text-base font-medium text-[#e0d2ff] transition-all hover:bg-[#755cb8] active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <div className="mt-8 border-t border-[#2d2b31] pt-6 text-center text-sm text-[#cbc4d2]">
            Already have an account?
            <button
              type="button"
              onClick={() => navigate("/")}
              className="ml-1 font-bold text-[#cfbcff] hover:underline"
            >
              Sign in
            </button>
          </div>
        </div>

        <footer className="mt-6 text-center">
          <DemoCredentials />
          <p className="mt-4 text-xs text-[#494551]">
            © {new Date().getFullYear()} TeamSync. Team collaboration platform.
          </p>
        </footer>
      </section>
    </main>
  );
}
