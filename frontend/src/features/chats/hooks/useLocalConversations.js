import { useEffect, useState } from "react";

const STORAGE_PREFIX = "team-sync-local-chats";

const readConversations = (storageKey) => {
  try {
    const savedConversations = localStorage.getItem(storageKey);
    return savedConversations ? JSON.parse(savedConversations) : {};
  } catch {
    return {};
  }
};

export const useLocalConversations = (employeeId) => {
  const storageKey = `${STORAGE_PREFIX}:${employeeId || "guest"}`;
  const [messagesByContact, setMessagesByContact] = useState(() =>
    readConversations(storageKey),
  );

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(messagesByContact));
    } catch {
      // Keep the chat usable if browser storage is unavailable.
    }
  }, [messagesByContact, storageKey]);

  const sendMessage = (contactId, text) => {
    const message = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      senderId: employeeId,
      text,
      createdAt: new Date().toISOString(),
    };

    setMessagesByContact((current) => ({
      ...current,
      [contactId]: [...(current[contactId] ?? []), message],
    }));
  };

  return { messagesByContact, sendMessage };
};
