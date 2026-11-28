import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useLocation } from "react-router";
import TeamSyncLogo from "../../../dashboard/ui/components/TeamSyncLogo.jsx";
import LightfallBackground from "../../../../shared/ui/LightfallBackground.jsx";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
.synthetix-login { font-family: 'Inter', sans-serif; }
.synthetix-login .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
`;

const labelCls =
  "text-[11px] leading-4 tracking-[0.05em] font-semibold uppercase text-[#cbc4d2]";
const inputCls =
  "w-full bg-[#0f0d13] border rounded-lg h-12 px-4 text-base text-[#e6e0e9] placeholder:text-[#494551] focus:ring-2 focus:ring-[#cfbcff] focus:border-transparent outline-none transition-all";
const errCls = "text-xs text-[#ffb4ab] pl-1";

const Icon = ({ name, className = "" }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

export default function LoginPage() {
  const location = useLocation();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    errors,
    isSubmitting,
    authError,
    showPasswordHelp,
    onLoginSubmit,
    navigate,
  } = useAuth();
  const registrationSuccess = location.state?.registrationSuccess;

  useEffect(() => {
    if (location.state?.registeredEmail) {
      setValue("email", location.state.registeredEmail, { shouldValidate: true });
    }
  }, [location.state, setValue]);
  const border = (f) => (errors[f] ? "border-[#ffb4ab]" : "border-[#2d2b31]");

  return (
    <div className="synthetix-login relative isolate min-h-screen overflow-hidden bg-[#141218] text-[#e6e0e9] flex flex-col items-center justify-center px-4 py-12">
      <style>{css}</style>

      <LightfallBackground />

      <main className="relative z-[1] w-full max-w-[500px]">
        <div className="bg-[#1e1c21] border border-[#2d2b31] rounded-2xl p-9 shadow-2xl shadow-black/40">
          {/* Brand */}
          <div className="flex flex-col items-center text-center">
            <TeamSyncLogo centered />
            <p className="mt-1 text-base text-[#cbc4d2]">
              Sign in to your workspace
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onLoginSubmit)}
            noValidate
            className="mt-8 space-y-5"
          >
            {registrationSuccess && (
              <div role="status" className="rounded-xl border border-[#6ad5a0]/30 bg-[#6ad5a0]/10 px-4 py-3 text-sm text-[#a9f0c7]">
                Your account was created. Sign in with your new credentials.
              </div>
            )}
            {authError && (
              <div role="alert" className="rounded-xl border border-[#ffb4ab]/30 bg-[#ffb4ab]/10 px-4 py-3 text-sm text-[#ffb4ab]">
                {authError}
                {authError.includes("No account was found") && (
                  <button type="button" onClick={() => navigate("/register")} className="ml-1 font-semibold underline underline-offset-2">
                    Create one
                  </button>
                )}
              </div>
            )}
            <div className="space-y-2">
              <label htmlFor="email" className={`block pl-1 ${labelCls}`}>
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                aria-invalid={!!errors.email}
                className={`${inputCls} ${border("email")}`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                    setValueAs: (value) => value.trim().toLowerCase(),
                })}
              />
              {errors.email && (
                <p role="alert" className={errCls}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <label htmlFor="password" className={labelCls}>
                  Password
                </label>
                <button type="button" onClick={showPasswordHelp} className="text-sm text-[#cfbcff] hover:underline">
                  Forgot password?
                </button>
              </div>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={!!errors.password}
                className={`${inputCls} ${border("password")}`}
                {...register("password", {
                  required: "Password is required",
                    validate: (value) => value.trim().length > 0 || "Password is required",
                })}
              />
              {errors.password && (
                <p role="alert" className={errCls}>
                  {errors.password.message}
                </p>
              )}
            </div>

            <label
              htmlFor="remember"
              className="flex items-center gap-3 pl-1 cursor-pointer w-fit"
            >
              <input
                id="remember"
                type="checkbox"
                className="w-5 h-5 rounded border border-[#494551] bg-[#0f0d13] accent-[#cfbcff] focus:ring-2 focus:ring-[#cfbcff] focus:ring-offset-0"
                {...register("remember")}
              />
              <span className="text-sm text-[#cbc4d2]">Stay signed in</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 flex items-center justify-center gap-2 rounded-lg bg-[#6750a4] text-[#e0d2ff] text-base font-medium hover:bg-[#755cb8] active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Signing in…" : "Sign In"}
              {!isSubmitting && <Icon name="login" className="text-[22px]" />}
            </button>
          </form>

          {/* Sign up */}
          <div className="mt-8 pt-6 border-t border-[#2d2b31] text-center text-sm text-[#cbc4d2]">
            Don't have an account?{" "}
            <a
              onClick={() => navigate("/register")}
              className="font-bold text-[#cfbcff] hover:underline ml-1"
            >
              Sign Up
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 text-center">
          <p className="text-sm text-[#494551]">
            © 2024 Team Sync. Team collaboration platform.
          </p>
          <div className="mt-2 flex justify-center gap-6 text-sm text-[#494551]">
            <a href="#" className="hover:text-[#cbc4d2] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#cbc4d2] transition-colors">
              Terms of Service
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
