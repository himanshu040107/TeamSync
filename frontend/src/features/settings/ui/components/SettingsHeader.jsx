import { Settings2 } from "lucide-react";

const SettingsHeader = () => (
  <header>
    <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
      <span>Workspace</span>
      <span>/</span>
      <span className="text-[var(--primary)]">Settings</span>
    </div>
    <div className="flex items-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
        <Settings2 size={22} />
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Manage your profile and the updates you receive.
        </p>
      </div>
    </div>
  </header>
);

export default SettingsHeader;
