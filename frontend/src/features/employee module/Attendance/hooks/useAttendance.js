import { useEffect, useMemo, useState } from "react";

const getDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const readEntries = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
};

export const useAttendance = (employeeId) => {
  const storageKey = `team-sync-attendance:${employeeId || "guest"}`;
  const [entries, setEntries] = useState(() => readEntries(storageKey));
  const [clock, setClock] = useState(() => Date.now());

  useEffect(() => {
    setEntries(readEntries(storageKey));
  }, [storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries));
    } catch {
      // Attendance remains available for this session if storage is unavailable.
    }
  }, [entries, storageKey]);

  useEffect(() => {
    const intervalId = window.setInterval(() => setClock(Date.now()), 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const todayKey = getDateKey();
  const today = entries[todayKey] || null;
  const history = useMemo(
    () =>
      Object.entries(entries)
        .map(([date, entry]) => ({ date, ...entry }))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [entries],
  );
  const workedDays = history.filter((entry) => entry.clockIn).length;

  const clockIn = () => {
    setEntries((current) => ({
      ...current,
      [todayKey]: { ...current[todayKey], clockIn: new Date().toISOString() },
    }));
  };

  const clockOut = () => {
    setEntries((current) => ({
      ...current,
      [todayKey]: {
        ...current[todayKey],
        clockOut: new Date().toISOString(),
      },
    }));
  };

  const elapsedMs = today?.clockIn
    ? Math.max(
        0,
        new Date(today.clockOut || clock).getTime() -
          new Date(today.clockIn).getTime(),
      )
    : 0;

  return {
    today,
    todayKey,
    history,
    workedDays,
    elapsedMs,
    clockIn,
    clockOut,
  };
};
