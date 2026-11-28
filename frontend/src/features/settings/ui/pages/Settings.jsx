import { useSelector } from "react-redux";
import SettingsHeader from "../components/SettingsHeader.jsx";
import ProfileSettings from "../components/ProfileSettings.jsx";
import NotificationSettings from "../components/NotificationSettings.jsx";

const Settings = () => {
  const employeeId = useSelector((state) => state.auth.employee?._id);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <SettingsHeader />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)]">
          <ProfileSettings />
          <NotificationSettings key={employeeId || "guest"} employeeId={employeeId} />
        </div>
      </div>
    </div>
  );
};

export default Settings;
