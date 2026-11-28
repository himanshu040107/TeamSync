import { Search } from "lucide-react";
import ContactAvatar from "./ContactAvatar.jsx";

const formatPreviewTime = (date) => {
  if (!date) return "";
  const messageDate = new Date(date);
  const today = new Date();
  return messageDate.toDateString() === today.toDateString()
    ? messageDate.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    : messageDate.toLocaleDateString([], { month: "short", day: "numeric" });
};

const ConversationList = ({
  contacts,
  messagesByContact,
  currentEmployeeId,
  activeContactId,
  onSelectContact,
  search,
  onSearchChange,
}) => {
  const filteredContacts = contacts
    .filter((contact) => contact._id !== currentEmployeeId)
    .filter((contact) => {
      const query = search.trim().toLowerCase();
      return (
        !query ||
        contact.name?.toLowerCase().includes(query) ||
        contact.email?.toLowerCase().includes(query)
      );
    })
    .sort((first, second) => {
      const firstDate = messagesByContact[first._id]?.at(-1)?.createdAt ?? "";
      const secondDate = messagesByContact[second._id]?.at(-1)?.createdAt ?? "";
      return secondDate.localeCompare(firstDate);
    });

  return (
    <aside className="flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] lg:min-h-0">
      <div className="border-b border-[var(--border-color)] p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Messages
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {filteredContacts.length} teammates
            </p>
          </div>
          <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)]">
            Preview
          </span>
        </div>

        <label className="relative mt-4 block">
          <Search
            size={17}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search people..."
            aria-label="Search teammates"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] py-2.5 pl-10 pr-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--primary)]"
          />
        </label>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {filteredContacts.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
            No teammates found.
          </p>
        ) : (
          filteredContacts.map((contact) => {
            const messages = messagesByContact[contact._id] ?? [];
            const lastMessage = messages.at(-1);
            const selected = contact._id === activeContactId;

            return (
              <button
                key={contact._id}
                type="button"
                onClick={() => onSelectContact(contact)}
                aria-current={selected ? "true" : undefined}
                className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                  selected
                    ? "bg-[var(--primary-soft)]"
                    : "hover:bg-[var(--bg-hover)]"
                }`}
              >
                <ContactAvatar avatar={contact.avatar} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {contact.name}
                    </span>
                    <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                      {formatPreviewTime(lastMessage?.createdAt)}
                    </span>
                  </span>
                  <span className="mt-1 block truncate text-xs text-[var(--text-muted)]">
                    {lastMessage?.text || contact.email || "Start a conversation"}
                  </span>
                </span>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default ConversationList;
