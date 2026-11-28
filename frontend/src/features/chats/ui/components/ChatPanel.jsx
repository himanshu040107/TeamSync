import { useEffect, useRef } from "react";
import { MessageCircle, ShieldCheck } from "lucide-react";
import ContactAvatar from "./ContactAvatar.jsx";
import MessageComposer from "./MessageComposer.jsx";

const formatMessageTime = (date) =>
  new Date(date).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

const ChatPanel = ({ contact, currentEmployeeId, messages, onSend }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!contact) {
    return (
      <section className="flex min-h-[560px] flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 text-center lg:min-h-0">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <MessageCircle size={30} />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-[var(--text-primary)]">
          Your conversations
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text-muted)]">
          Select a teammate to open a conversation. Messages in this preview are
          saved only in this browser.
        </p>
      </section>
    );
  }

  return (
    <section className="flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] lg:min-h-0">
      <header className="flex items-center gap-3 border-b border-[var(--border-color)] p-4 sm:px-5">
        <ContactAvatar avatar={contact.avatar} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold text-[var(--text-primary)]">
            {contact.name}
          </h2>
          <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
            {[contact.role, contact.department].filter(Boolean).join(" · ") ||
              contact.email}
          </p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-[var(--tertiary-soft)] px-2.5 py-1 text-[10px] font-medium text-[var(--tertiary)] sm:inline-flex">
          <ShieldCheck size={13} /> Local preview
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6">
        {messages.length === 0 ? (
          <div className="m-auto max-w-sm text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[var(--bg-card)] text-[var(--text-muted)]">
              <MessageCircle size={22} />
            </div>
            <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
              Start a conversation with {contact.name.split(" ")[0]}
            </p>
            <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
              Your messages are stored in this browser and aren’t sent to the
              other teammate.
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isMine = message.senderId === currentEmployeeId;
            return (
              <div
                key={message.id}
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 ${
                    isMine
                      ? "rounded-br-md bg-[var(--primary)] text-white"
                      : "rounded-bl-md bg-[var(--bg-main)] text-[var(--text-primary)]"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words text-sm leading-6">
                    {message.text}
                  </p>
                  <p
                    className={`mt-1 text-right text-[10px] ${
                      isMine ? "text-white/70" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {formatMessageTime(message.createdAt)}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <MessageComposer onSend={onSend} />
    </section>
  );
};

export default ChatPanel;
