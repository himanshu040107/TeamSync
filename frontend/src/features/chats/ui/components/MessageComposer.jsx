import { useState } from "react";
import { Send } from "lucide-react";

const MessageComposer = ({ onSend, disabled = false }) => {
  const [message, setMessage] = useState("");

  const send = () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || disabled) return;
    onSend(trimmedMessage);
    setMessage("");
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
      className="flex items-end gap-3 border-t border-[var(--border-color)] p-4 sm:p-5"
    >
      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            send();
          }
        }}
        disabled={disabled}
        rows={1}
        maxLength={2000}
        placeholder="Write a message..."
        aria-label="Message"
        className="max-h-32 min-h-11 flex-1 resize-y rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={disabled || !message.trim()}
        className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send size={16} />
        <span className="hidden sm:inline">Send</span>
      </button>
    </form>
  );
};

export default MessageComposer;
