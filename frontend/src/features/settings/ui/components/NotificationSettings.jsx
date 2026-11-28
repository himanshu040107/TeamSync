import { Bell, Mail } from "lucide-react";
import { useNotificationPreferences } from "../../hooks/useNotificationPreferences.js";
import SettingsToggle from "./SettingsToggle.jsx";

const NotificationSettings = ({ employeeId }) => {
  const { preferences, updatePreference } =
    useNotificationPreferences(employeeId);

  return (
    <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)] sm:p-6">
      <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--tertiary-soft)] text-[var(--tertiary)]">
          <Bell size={20} />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Notification preferences</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Choose which workspace updates matter to you.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <SettingsToggle
          label="Task assignments"
          description="When a task is assigned or reassigned to you."
          checked={preferences.taskAssignments}
          onChange={(value) => updatePreference("taskAssignments", value)}
        />
        <SettingsToggle
          label="Deadline reminders"
          description="Reminders for tasks that are due soon."
          checked={preferences.deadlineReminders}
          onChange={(value) => updatePreference("deadlineReminders", value)}
        />
        <SettingsToggle
          label="Weekly summary"
          description="A weekly overview of your tasks and activity."
          checked={preferences.weeklySummary}
          onChange={(value) => updatePreference("weeklySummary", value)}
        />
        <SettingsToggle
          label="Team announcements"
          description="Updates shared with your workspace."
          checked={preferences.productUpdates}
          onChange={(value) => updatePreference("productUpdates", value)}
        />
      </div>

      <p className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Mail size={14} /> Preferences are saved for this account on this device.
      </p>
    </section>
  );
};

export default NotificationSettings;
