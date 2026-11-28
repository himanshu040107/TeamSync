import { LoaderCircle } from "lucide-react";

const LoadingScreen = ({
  label = "Loading your workspace...",
  fullScreen = false,
}) => (
  <div
    role="status"
    aria-live="polite"
    className={`flex flex-col items-center justify-center bg-[var(--bg-main)] px-6 text-center ${
      fullScreen ? "min-h-screen" : "min-h-[48vh]"
    }`}
  >
    <div className="relative flex size-16 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
      <span className="absolute inset-0 animate-ping rounded-2xl bg-[var(--primary)]/10" />
      <LoaderCircle size={27} className="relative animate-spin" />
    </div>
    <p className="mt-5 text-sm font-semibold text-[var(--text-primary)]">
      {label}
    </p>
    <div className="mt-4 h-1 w-40 overflow-hidden rounded-full bg-[var(--bg-card)]">
      <div className="h-full w-2/3 animate-pulse rounded-full bg-[var(--primary)]" />
    </div>
  </div>
);

export default LoadingScreen;
