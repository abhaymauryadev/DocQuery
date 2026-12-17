"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ChatSummary {
  id: string;
  title: string;
  createdAt: string;
}

interface ChatHistoryProps {
  workspaceId: string;
  activeId: string | null;
  disabled?: boolean;
  onSelect: (id: string) => void;
}

export function ChatHistory({
  workspaceId,
  activeId,
  disabled,
  onSelect,
}: ChatHistoryProps) {
  const [chats, setChats] = useState<ChatSummary[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`/api/workspaces/${workspaceId}/conversations`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setChats)
      .catch(() => setFailed(true));
  }, [workspaceId]);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <h2 className="text-lg font-medium text-ink">Chat history</h2>
      {failed ? (
        <p className="mt-4 text-sm text-flag" role="alert">
          Could not load your chat history.
        </p>
      ) : !chats ? (
        <p className="mt-4 text-sm text-graphite">Loading…</p>
      ) : chats.length === 0 ? (
        <p className="mt-4 text-sm text-graphite">No past chats yet.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {chats.map((chat) => (
            <li key={chat.id}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSelect(chat.id)}
                className={cn(
                  "w-full rounded-card border border-rule px-4 py-3 text-left hover:bg-raise disabled:opacity-50",
                  chat.id === activeId && "bg-signal-tint",
                )}
              >
                <span className="block truncate text-sm text-ink">
                  {chat.title}
                </span>
                <span className="text-xs text-graphite">
                  {new Date(chat.createdAt).toLocaleString()}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
