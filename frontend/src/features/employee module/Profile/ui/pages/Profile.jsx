import { useState } from "react";
import { useSelector } from "react-redux";
import { BriefcaseBusiness, Building2, Mail, ShieldCheck } from "lucide-react";
import DefaultProfileAvatar from "../../../../dashboard/ui/components/DefaultProfileAvatar.jsx";
import ProfileSettings from "../../../../settings/ui/components/ProfileSettings.jsx";

const getDisplayName = (employee) => {
  const possibleName =
    employee?.name ||
    employee?.fullName ||
    employee?.displayName ||
    [employee?.firstName, employee?.lastName].filter(Boolean).join(" ");
  return possibleName && !/^(no\s*name|unknown|undefined|null|user)$/i.test(possibleName.trim())
    ? possibleName
    : employee?.email?.split("@")[0] || "My profile";
};

const Profile = () => {
  const employee = useSelector((state) => state.auth.employee);
  const name = getDisplayName(employee);
  const photo =
    typeof employee?.avatar === "string" &&
    !/(default|placeholder|no[-_]?avatar|anonymous|ui-avatars)/i.test(
      employee.avatar,
    )
      ? employee.avatar
      : "";
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <main className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <p className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>Workspace</span><span>/</span>
            <span className="text-[var(--primary)]">Profile</span>
          </p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">My profile</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Manage your personal details and how teammates see you.
          </p>
        </header>

        <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
          <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[var(--primary-strong)] via-[var(--primary)] to-[var(--secondary)] sm:h-36">
            <div className="absolute -right-8 -top-24 size-64 rounded-full border border-white/10" />
            <div className="absolute -right-1 top-[-5.5rem] size-48 rounded-full border border-white/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>
          <div className="px-5 pb-6 sm:px-7 sm:pb-7">
            <div className="flex flex-col items-center gap-4 pt-5 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">
              <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-[var(--border-color)] bg-[var(--bg-surface)] shadow-md sm:size-28">
                {photo && !photoFailed ? (
                  <img src={photo} alt="" onError={() => setPhotoFailed(true)} className="size-full rounded-full object-cover" />
                ) : (
                  <DefaultProfileAvatar className="size-full" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="break-words text-2xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {name}
                </h2>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {employee?.role || "Team member"}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--positive)]/20 bg-[var(--positive-soft)] px-3.5 py-2 text-xs font-semibold capitalize text-[var(--positive)] sm:ml-auto">
                <span className="size-1.5 rounded-full bg-[var(--positive)]" />
                <ShieldCheck size={14} /> {employee?.status || "Active"}
              </span>
            </div>

            <div className="mt-6 grid gap-3 border-t border-[var(--border-color)] pt-5 sm:grid-cols-3">
              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[var(--bg-main)] p-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]"><Mail size={17} /></span>
                <div className="min-w-0"><p className="text-[11px] text-[var(--text-muted)]">Email</p><p className="truncate text-sm font-medium">{employee?.email || "Not provided"}</p></div>
              </div>
              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[var(--bg-main)] p-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]"><Building2 size={17} /></span>
                <div className="min-w-0"><p className="text-[11px] text-[var(--text-muted)]">Department</p><p className="truncate text-sm font-medium capitalize">{employee?.department?.name || employee?.department || "Not assigned"}</p></div>
              </div>
              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[var(--bg-main)] p-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]"><BriefcaseBusiness size={17} /></span>
                <div className="min-w-0"><p className="text-[11px] text-[var(--text-muted)]">Role</p><p className="truncate text-sm font-medium capitalize">{employee?.role || "Employee"}</p></div>
              </div>
            </div>
          </div>
        </section>

        <ProfileSettings />
      </div>
    </main>
  );
};

export default Profile;
