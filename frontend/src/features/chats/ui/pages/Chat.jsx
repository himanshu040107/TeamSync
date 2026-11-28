import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getChatContacts } from "../../api/chatApi.js";
import { useLocalConversations } from "../../hooks/useLocalConversations.js";
import ChatPanel from "../components/ChatPanel.jsx";
import ConversationList from "../components/ConversationList.jsx";

const ChatWorkspace = ({ employee }) => {
  const [activeContactId, setActiveContactId] = useState(null);
  const [search, setSearch] = useState("");
  const {
    data: contacts = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["chat-contacts", employee?._id],
    queryFn: () => getChatContacts({ role: employee?.role }),
    staleTime: 60_000,
  });
  const { messagesByContact, sendMessage } = useLocalConversations(employee?._id);

  const activeContact = useMemo(
    () => contacts.find((contact) => contact._id === activeContactId) ?? null,
    [contacts, activeContactId],
  );
  const activeMessages = activeContact
    ? messagesByContact[activeContact._id] ?? []
    : [];

  return (
    <main className="min-h-[calc(100vh-7rem)] bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <header>
          <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-[var(--primary)]">Chat</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Team chat
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Find a teammate and start a conversation.
          </p>
        </header>

        {isPending ? (
          <div className="grid min-h-[560px] gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]" />
            <div className="animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]" />
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--danger)]"
          >
            Could not load teammates: {error?.response?.data?.message || error?.message}
          </div>
        ) : (
          <div className="grid min-h-[560px] gap-5 lg:h-[calc(100vh-15rem)] lg:grid-cols-[320px_minmax(0,1fr)]">
            <ConversationList
              contacts={contacts}
              messagesByContact={messagesByContact}
              currentEmployeeId={employee?._id}
              activeContactId={activeContactId}
              onSelectContact={(contact) => setActiveContactId(contact._id)}
              search={search}
              onSearchChange={setSearch}
            />
            <ChatPanel
              contact={activeContact}
              currentEmployeeId={employee?._id}
              messages={activeMessages}
              onSend={(text) => {
                if (activeContact) sendMessage(activeContact._id, text);
              }}
            />
          </div>
        )}
      </div>
    </main>
  );
};

const Chat = () => {
  const employee = useSelector((state) => state.auth.employee);

  return (
    <ChatWorkspace key={employee?._id ?? "loading"} employee={employee} />
  );
};

export default Chat;
