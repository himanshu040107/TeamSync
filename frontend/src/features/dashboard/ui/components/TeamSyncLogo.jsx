import { RefreshCw } from "lucide-react";

const TeamSyncLogo = () => (
  <div className="flex min-w-0 flex-col items-center sm:items-start">
    <div className="flex min-w-0 items-center gap-2">
      <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/20 ring-1 ring-white/15 sm:size-11 sm:rounded-[15px]">
        <span className="relative flex items-center justify-center">
          <RefreshCw size={22} strokeWidth={2.2} />
          <span className="absolute size-1.5 rounded-full border border-[var(--primary)] bg-white" />
        </span>
      </span>
      <span className="hidden min-w-0 whitespace-nowrap leading-[0.92] sm:block">
        <span className="text-[20px] font-extrabold tracking-[-0.075em] text-[var(--text-primary)] lg:text-[25px]">
          Team
        </span>
        <span className="text-[20px] font-extrabold tracking-[-0.075em] text-[var(--primary)] lg:text-[25px]">
          Sync
        </span>
      </span>
    </div>
    <div className="mt-3 hidden w-full sm:block">
      <span className="block truncate text-center text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)] lg:text-[10px] lg:tracking-[0.14em]">
        Enterprise Workspace
      </span>
    </div>
  </div>
);

export default TeamSyncLogo;
