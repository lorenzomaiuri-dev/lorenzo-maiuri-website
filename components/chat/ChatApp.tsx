"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import CitationLink from "@/components/chat/CitationLink";
import ToolCall from "@/components/chat/ToolCall";
import { executeAction } from "@/lib/chat/action-handler";
import { useContactModal } from "@/lib/context/contact-modal-context";
import { chatbotMeta } from "@/lib/data/chatbot-meta";
import { useStreamingChat } from "@/lib/hooks/useStreamingChat";

// ─── Agent label mapping ───────────────────────────────────────────────────

const AGENT_LABELS: Record<string, string> = {
  router_agent: "Reading your question",
  project_agent: "Looking through the projects",
  technical_agent: "Checking skills and background",
  availability_agent: "Checking availability",
  contact_agent: "Finding contact details",
};

function statusLabel(agent: string | null, slowWarning: boolean): string {
  if (slowWarning) return "Still working on it";
  return (agent && AGENT_LABELS[agent]) || "Thinking";
}

// ─── Markdown content renderer ───────────────────────────────────────────

function MsgContent({ text }: { text: string }) {
  return (
    <Markdown
      components={{
        p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
        ul: ({ children }) => <ul className="list-disc pl-5 mb-3 last:mb-0">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal pl-5 mb-3 last:mb-0">{children}</ol>,
        pre: ({ children }) => (
          <pre className="overflow-x-auto bg-surface p-3 my-3 text-[0.88rem]">{children}</pre>
        ),
        code: ({ children }) => <code className="font-mono text-[0.9em]">{children}</code>,
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer" className="link">
            {children}
          </a>
        ),
        h1: ({ children }) => <p className="font-bold mb-1">{children}</p>,
        h2: ({ children }) => <p className="font-bold mb-1">{children}</p>,
        h3: ({ children }) => <p className="font-bold mb-1">{children}</p>,
      }}
    >
      {text}
    </Markdown>
  );
}

// ─── Main component ───────────────────────────────────────────────────────

export default function ChatApp() {
  const router = useRouter();
  const { openModal } = useContactModal();

  const { messages, isStreaming, currentAgent, currentThinking, sendMessage, retry, reset } =
    useStreamingChat({
      onAction: (action) => executeAction(action, { openModal, router }),
    });

  const [input, setInput] = useState("");
  const [slowWarning, setSlowWarning] = useState(false);
  const slowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll on new content.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, currentThinking]);

  // Return focus to the input when an answer ends (not on page load).
  const wasStreaming = useRef(false);
  useEffect(() => {
    if (wasStreaming.current && !isStreaming) inputRef.current?.focus({ preventScroll: true });
    wasStreaming.current = isStreaming;
  }, [isStreaming]);

  // Show "taking a moment..." label after 2s of waiting for first token.
  useEffect(() => {
    if (slowTimerRef.current) clearTimeout(slowTimerRef.current);

    if (!isStreaming) {
      setSlowWarning(false);
      return;
    }
    const lastMsg = messages[messages.length - 1];
    const isWaiting =
      lastMsg?.role === "assistant" && lastMsg.isStreaming && lastMsg.content === "";
    if (!isWaiting) {
      setSlowWarning(false);
      return;
    }
    slowTimerRef.current = setTimeout(() => setSlowWarning(true), 2000);
    return () => {
      if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
    };
  }, [isStreaming, messages]);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;
    setInput("");
    sendMessage(trimmed);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  }

  function handleReset() {
    reset();
    setInput("");
    inputRef.current?.focus();
  }

  const started = messages.some((m) => m.role === "user");

  return (
    <div className="border border-line rounded-[6px] overflow-hidden">
      <div
        ref={scrollRef}
        className="min-h-60 max-h-[min(62vh,38rem)] overflow-y-auto px-5 py-6 sm:px-7 flex flex-col gap-6"
        aria-live="polite"
        aria-label="Chat messages"
        role="log"
      >
        {messages.map((msg, i) => {
          const isLast = i === messages.length - 1;
          const isUser = msg.role === "user";
          const isWaiting = !isUser && msg.isStreaming && msg.content === "";

          return (
            <div
              key={i}
              className={`flex flex-col gap-2 ${isUser ? "self-end max-w-[85%]" : "self-start max-w-[62ch]"}`}
            >
              {isWaiting ? (
                <p className="text-muted" role="status">
                  {statusLabel(currentAgent, slowWarning)}
                  <span className="animate-blink">…</span>
                </p>
              ) : (
                <div
                  className={
                    isUser
                      ? "bg-surface rounded-[4px] px-4 py-2.5"
                      : msg.isError
                        ? "text-muted"
                        : ""
                  }
                >
                  <MsgContent text={msg.content} />
                </div>
              )}

              {msg.isError && isLast && (
                <button
                  type="button"
                  onClick={retry}
                  className="link self-start cursor-pointer"
                >
                  Try again
                </button>
              )}

              {!isUser && msg.toolCalls && msg.toolCalls.length > 0 && (
                <details className="text-[0.88rem] text-muted">
                  <summary className="cursor-pointer">How I found this</summary>
                  <ul className="mt-1 space-y-0.5">
                    {msg.toolCalls.map((tc, n) => (
                      <ToolCall key={n} toolCall={tc} />
                    ))}
                  </ul>
                </details>
              )}

              {!isUser && msg.citations && msg.citations.length > 0 && (
                <p className="text-[0.95rem]">
                  <span className="text-muted">Sources: </span>
                  {msg.citations.map((c, n) => (
                    <span key={n}>
                      {n > 0 && ", "}
                      <CitationLink citation={c} />
                    </span>
                  ))}
                </p>
              )}
            </div>
          );
        })}

        {!started && (
          <ul className="flex flex-col items-start gap-2.5">
            {chatbotMeta.suggestedPrompts.map((p) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => handleSend(p)}
                  disabled={isStreaming}
                  className="link text-left cursor-pointer"
                >
                  {p}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-end border-t border-line focus-within:bg-surface">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isStreaming}
          placeholder="Ask about my work"
          rows={1}
          aria-label="Your question"
          className="flex-1 min-w-0 resize-none bg-transparent px-5 py-4 sm:px-7 outline-none placeholder:text-muted max-h-36"
        />
        <button
          type="button"
          onClick={() => handleSend(input)}
          disabled={isStreaming || !input.trim()}
          className="px-5 py-4 sm:px-7 font-semibold cursor-pointer disabled:cursor-default disabled:text-muted"
        >
          Send
        </button>
      </div>
      {started && (
        <div className="border-t border-line px-5 py-2.5 sm:px-7 text-[0.95rem]">
          <button type="button" onClick={handleReset} className="link cursor-pointer">
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
