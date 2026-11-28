import { useEffect, useState } from "react";

const STORAGE_KEY = "team-sync-notification-preferences";
const DEFAULT_PREFERENCES = {
  taskAssignments: true,
  deadlineReminders: true,
  weeklySummary: false,
  productUpdates: false,
};

const readPreferences = (storageKey) => {
  try {
    const savedPreferences = localStorage.getItem(storageKey);
    return savedPreferences
      ? { ...DEFAULT_PREFERENCES, ...JSON.parse(savedPreferences) }
      : DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
};

export const useNotificationPreferences = (employeeId) => {
  const storageKey = `${STORAGE_KEY}:${employeeId || "guest"}`;
  const [preferences, setPreferences] = useState(() =>
    readPreferences(storageKey),
  );

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
    } catch {
      // Keep the settings usable if browser storage is unavailable.
    }
  }, [preferences, storageKey]);

  const updatePreference = (name, value) => {
    setPreferences((current) => ({ ...current, [name]: value }));
  };

  return { preferences, updatePreference };
};
