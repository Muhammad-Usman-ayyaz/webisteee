"use client";

import { useEffect, useId, useRef, useState } from "react";
import { DemoDisclosure } from "./DemoShell";

type Msg = { id: number; from: "bot" | "user"; text: string; chips?: string[]; handover?: boolean };

const BUSINESS = "Brightsmile Dental";
const SLOTS = ["Thu 10:30", "Thu 15:00", "Fri 09:15"];

const SUGGESTIONS = [
  "When are you open?",
  "Can I book a check-up?",
  "How much is a cleaning?",
  "Do you accept insurance?",
  "I have a bad toothache",
];

// Scripted replies. A production assistant answers from the business's own documents instead.
function reply(input: string): Omit<Msg, "id" | "from"> {
  const q = input.toLowerCase();
  if (SLOTS.some((s) => q === s.toLowerCase()))
    return {
      text: `Done. You are booked for a check-up on ${input}. In a real setup you would now get a confirmation by email or WhatsApp, and a reminder the day before. (Demo: no booking was made.)`,
    };
  if (/(pain|toothache|hurt|emergency|bleed|swollen)/.test(q))
    return {
      text: "I'm sorry you're in pain. This is something a person should handle, so I'm passing your message to our reception team now. If it is severe or you have swelling, please call the clinic directly.",
      handover: true,
    };
  if (/(book|appointment|check-?up|available|slot|schedule)/.test(q))
    return { text: "Of course. These check-up times are free this week. Which suits you?", chips: SLOTS };
  if (/(open|hour|time|close|saturday|sunday|weekend)/.test(q))
    return { text: "We're open Monday to Friday 8:30 to 18:00, and Saturday 9:00 to 13:00. We're closed on Sundays." };
  if (/(price|cost|much|fee|clean|hygien)/.test(q))
    return {
      text: "A check-up with a scale and polish is $85 on this sample price list. Whitening and other treatments are priced after a check-up. Would you like to book one?",
      chips: ["Can I book a check-up?"],
    };
  if (/(insurance|insur|cover|plan)/.test(q))
    return {
      text: "We work with most major dental plans. Bring your plan details to your first visit and reception will check your cover before any treatment.",
    };
  if (/(where|address|park|location|find)/.test(q))
    return { text: "We're at 14 Harbour Street (a sample address). There's free parking behind the building." };
  if (/\b(hi|hello|hey|salam|good (morning|afternoon|evening))\b/.test(q))
    return { text: `Hello! I'm the ${BUSINESS} assistant. I can help with opening hours, prices and booking a check-up.` };
  return {
    text: "I'm a demo with a small set of sample answers, so I can't help with that one. A real assistant answers from your own information, and hands anything it is unsure about to a person.",
    chips: ["Can I book a check-up?", "When are you open?"],
  };
}

export default function ChatDemo({ compact = false }: { compact?: boolean }) {
  const [messages, setMessages] = useState<Msg[]>([
    { id: 0, from: "bot", text: `Hi, I'm the ${BUSINESS} assistant. Ask me about opening hours, prices or booking a check-up.` },
  ]);
  const [typing, setTyping] = useState(false);
  const [streaming, setStreaming] = useState<{ id: number; shown: number } | null>(null);
  const [input, setInput] = useState("");
  const inputId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Keep the newest message in view, scrolling only the chat panel (never the page).
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, streaming?.shown]);

  const busy = typing || streaming !== null;

  function send(text: string) {
    const clean = text.trim();
    if (!clean || busy) return;
    setInput("");
    const userMsg: Msg = { id: nextId.current++, from: "user", text: clean };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);

    const r = reply(clean);
    const botMsg: Msg = { id: nextId.current++, from: "bot", ...r };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const think = 650 + Math.min(900, clean.length * 18);

    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, botMsg]);
        if (reduced) return;
        // Stream the reply in a few characters at a time.
        let shown = 0;
        setStreaming({ id: botMsg.id, shown: 0 });
        const step = () => {
          shown = Math.min(botMsg.text.length, shown + 3);
          setStreaming({ id: botMsg.id, shown });
          if (shown < botMsg.text.length) timers.current.push(window.setTimeout(step, 16));
          else setStreaming(null);
        };
        step();
      }, think),
    );
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyping(false);
    setStreaming(null);
    setMessages((m) => m.slice(0, 1));
  }

  const last = messages[messages.length - 1];

  return (
    <div className="theme-dark flex h-full flex-col overflow-hidden rounded-xl border border-line-strong bg-[#0b1224] shadow-[0_40px_120px_-40px_rgba(37,99,235,0.55)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#0e1730] px-4 py-3">
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand to-accent text-xs font-bold text-white">
          BD
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0e1730] bg-emerald-400" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{BUSINESS} assistant</p>
          <p className="text-[11px] text-muted">Fictional clinic · scripted sample answers</p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-line px-3 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          Restart
        </button>
      </div>

      {/* Messages */}
      <div
        ref={listRef}
        className={`flex-1 space-y-3 overflow-y-auto px-4 py-5 ${compact ? "h-[340px]" : "h-[420px]"}`}
        aria-live="polite"
        aria-label="Conversation"
        role="log"
      >
        {messages.map((m) => {
          const isStreaming = streaming?.id === m.id;
          const text = isStreaming ? m.text.slice(0, streaming!.shown) : m.text;
          return (
            <div key={m.id} className={`animate-fade-up flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                  m.from === "user" ? "rounded-br-md bg-brand text-white" : "rounded-bl-md bg-white/[0.07] text-ink"
                }`}
              >
                {m.handover && (
                  <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                      <path d="M8 2.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM2.5 14c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    Handed to a person
                  </span>
                )}
                {/* Screen readers get the whole message at once, not character by character. */}
                <span aria-hidden={isStreaming}>{text}</span>
                {isStreaming && <span className="sr-only">{m.text}</span>}
                {isStreaming && <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-accent" />}
              </div>
            </div>
          );
        })}
        {typing && (
          <div className="flex" aria-label="Assistant is typing">
            <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white/[0.07] px-4 py-3.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        {!busy && last.from === "bot" && last.chips && (
          <div className="animate-fade-up flex flex-wrap gap-2 pt-1">
            {last.chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => send(c)}
                className="rounded-full border border-accent/40 bg-accent/[0.08] px-3 py-1.5 text-[13px] font-medium text-accent transition-colors hover:bg-accent/20"
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Suggestions + input */}
      <div className="space-y-3 border-t border-white/[0.08] bg-[#0a1020] p-3">
        <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3" aria-label="Example questions">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              disabled={busy}
              onClick={() => send(s)}
              className="shrink-0 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-ink disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor={inputId} className="sr-only">
            Ask the sample assistant a question
          </label>
          <input
            id={inputId}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question…"
            autoComplete="off"
            maxLength={200}
            className="min-w-0 flex-1 rounded-full border border-line bg-white/[0.04] px-4 py-2.5 text-[16px] text-ink placeholder:text-slate-500 focus:border-accent/60 focus:outline-none md:text-sm"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white transition-all hover:bg-[#2b6cf5] disabled:opacity-40"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
        <DemoDisclosure>Scripted answers about a fictional clinic. Not connected to an AI model, and nothing you type is sent anywhere.</DemoDisclosure>
      </div>
    </div>
  );
}
