import { useEffect, useRef, useState } from "react";
import {
  Bell,
  BellRing,
  LogOut,
  Moon,
  Settings2,
  Sun,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { toggleTheme } from "../../../../shared/state/themeSlice.jsx";
import { logoutApi } from "../../../auth/apis/authApi.js";
import { removeEmployee } from "../../../auth/state/auth/authSlice.jsx";
import DefaultProfileAvatar from "./DefaultProfileAvatar.jsx";

const getEmployeeName = (employee) =>
  [
    employee?.name,
    employee?.fullName,
    employee?.displayName,
    [employee?.firstName, employee?.lastName].filter(Boolean).join(" "),
    employee?.username,
    employee?.email || employee?.emailAddress,
  ]
    .find(
      (value) =>
        typeof value === "string" &&
        value.trim() &&
        !/^(no\s*name|unknown|undefined|null|user)$/i.test(value.trim()),
    )
    ?.split("@")[0] || "My account";

const ProfileAvatar = ({ src }) => {
  const [hasImageError, setHasImageError] = useState(false);

  if (!src || hasImageError) {
    return <DefaultProfileAvatar />;
  }

  return (
    <img
      src={src}
      alt=""
      onError={() => setHasImageError(true)}
      className="size-9 rounded-full border border-[var(--border-color)] object-cover"
    />
  );
};

const TopNav = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employee = useSelector((state) => state.auth.employee);
  const employeeName = getEmployeeName(employee);
  // Employee photo uploads are saved in `avatar`; ignore unrelated profile
  // aliases that can contain the backend's shared default avatar.
  const possibleAvatar = employee?.avatar;
  const employeeAvatar =
    typeof possibleAvatar === "string" &&
    !/(default|placeholder|no[-_]?avatar|anonymous|ui-avatars)/i.test(
      possibleAvatar,
    )
      ? possibleAvatar
      : "";
  const mode = useSelector((state) => state.theme.mode);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!notificationRef.current?.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsNotificationsOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logoutApi();
    } finally {
      dispatch(removeEmployee());
      setIsLoggingOut(false);
    }
  };

  const openSettings = () => {
    setIsNotificationsOpen(false);
    navigate("/home/settings");
  };

  return (
    <header className="relative z-30 flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 shadow-[var(--shadow-md)] sm:px-5">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
          {employee?.role === "admin" ? "Admin workspace" : "Team workspace"}
        </p>
        <p className="mt-0.5 hidden text-xs text-[var(--text-muted)] sm:block">
          Stay connected with your team and work.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => dispatch(toggleTheme())}
          aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
          className="flex size-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        >
          {mode === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>

        <div className="relative" ref={notificationRef}>
          <button
            type="button"
            onClick={() => setIsNotificationsOpen((open) => !open)}
            aria-label="Notifications"
            aria-expanded={isNotificationsOpen}
            aria-haspopup="dialog"
            className={`relative flex size-10 items-center justify-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
              isNotificationsOpen
                ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--primary)]"
            }`}
          >
            <Bell size={19} />
          </button>

          {isNotificationsOpen && (
            <section
              role="dialog"
              aria-label="Notifications"
              className="absolute right-0 top-full mt-3 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-2xl shadow-black/20"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    Notifications
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Updates from your workspace
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNotificationsOpen(false)}
                  aria-label="Close notifications"
                  className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="px-5 py-8 text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <BellRing size={21} />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                  You’re all caught up
                </h3>
                <p className="mx-auto mt-1 max-w-[240px] text-xs leading-5 text-[var(--text-muted)]">
                  New task and workspace updates will appear here.
                </p>
              </div>

              <button
                type="button"
                onClick={openSettings}
                className="flex w-full items-center justify-center gap-2 border-t border-[var(--border-color)] px-5 py-3 text-xs font-semibold text-[var(--primary)] transition hover:bg-[var(--bg-hover)]"
              >
                <Settings2 size={15} />
                Notification preferences
              </button>
            </section>
          )}
        </div>

        <div className="hidden h-8 w-px bg-[var(--border-color)] sm:block" />

        <div className="hidden items-center gap-2.5 sm:flex">
          <ProfileAvatar
            key={employeeAvatar || employee?._id}
            src={employeeAvatar}
          />
          <span className="max-w-32">
            <span className="block truncate text-xs font-semibold text-[var(--text-primary)]">
              {employeeName}
            </span>
            <span className="mt-0.5 block truncate text-[10px] capitalize text-[var(--text-muted)]">
              {employee?.role || "Member"}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--danger)]/25 bg-[var(--danger-soft)] px-3 text-xs font-semibold text-[var(--danger)] transition hover:border-[var(--danger)]/50 hover:brightness-95 disabled:cursor-wait disabled:opacity-60 sm:px-4 sm:text-sm"
        >
          <LogOut size={16} />
          {isLoggingOut ? "Signing out..." : <span>Log out</span>}
        </button>
      </div>
    </header>
  );
};

export default TopNav;
