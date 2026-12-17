"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  DAY_NAMES,
  DAY_ORDER,
  dayLabel,
  fmtTime,
  formatPrice,
  handoff,
  respond,
  serviceById,
  type BotReply,
  type Card,
  type Chip,
  type FlowState,
} from "@/lib/assistant-engine";
import { demoClinic as biz } from "@/lib/demo-clinic";
import { DemoDisclosure } from "./DemoShell";

type Msg = { id: number; from: "bot" | "user"; text: string } & Partial<Omit<BotReply, "text">>;

const GREETING: Msg = {
  id: 0,
  from: "bot",
  text: `Hi, I'm the ${biz.shortName} assistant. I can answer questions about opening hours, prices and treatments, or book you an appointment.`,
};

/** Has the server got an AI key? Checked once per page load and shared by every chat on it. */
let aiCheck: Promise<boolean> | null = null;
function checkAi() {
  aiCheck ??= fetch("/api/assistant", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : { enabled: false }))
    .then((d: { enabled?: boolean }) => Boolean(d.enabled))
    .catch(() => false);
  return aiCheck;
}

type Size = "compact" | "default" | "tall";
const HEIGHTS: Record<Size, string> = { compact: "h-[360px]", default: "h-[440px]", tall: "h-[min(680px,72vh)] min-h-[460px]" };

export default function ChatDemo({ compact = false, size }: { compact?: boolean; size?: Size }) {
  const height = HEIGHTS[size ?? (compact ? "compact" : "default")];
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [flow, setFlow] = useState<FlowState>({ step: "idle" });
  const [typing, setTyping] = useState(false);
  const [streaming, setStreaming] = useState<{ id: number; shown: number } | null>(null);
  const [input, setInput] = useState("");
  const [ai, setAi] = useState(false);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const session = useRef(0);

  useEffect(() => {
    let live = true;
    checkAi().then((on) => live && setAi(on));
    return () => {
      live = false;
      timers.current.forEach(clearTimeout);
    };
  }, []);

  // Keep the newest message in view, scrolling only the chat panel (never the page).
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages, typing, streaming?.shown]);

  const busy = typing || streaming !== null;

  function deliver(reply: BotReply, startedAt: number, sessionId: number) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = Math.max(0, 550 + Math.min(700, reply.text.length * 6) - (performance.now() - startedAt));
    timers.current.push(
      window.setTimeout(() => {
        if (sessionId !== session.current) return;
        const msg: Msg = { id: nextId.current++, from: "bot", ...reply };
        setTyping(false);
        setMessages((m) => [...m, msg]);
        if (reduced || !reply.text) return;
        // Stream the reply in a few characters at a time; cards and chips appear once it's done.
        let shown = 0;
        setStreaming({ id: msg.id, shown: 0 });
        const step = () => {
          if (sessionId !== session.current) return;
          shown = Math.min(msg.text.length, shown + 4);
          setStreaming({ id: msg.id, shown });
          if (shown < msg.text.length) timers.current.push(window.setTimeout(step, 14));
          else setStreaming(null);
        };
        step();
      }, wait),
    );
  }

  async function send(value: string, label?: string) {
    const clean = value.trim();
    if (!clean || busy) return;
    const typed = label === undefined;
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: (label ?? clean).slice(0, 300) }]);
    setTyping(true);
    const startedAt = performance.now();
    const sessionId = session.current;

    const result = respond(biz, flow, clean);
    setFlow(result.state);
    let reply = result.reply;

    // Optional AI mode: free-text questions (not booking steps) go to the server route,
    // which answers only from the clinic data. Any failure quietly keeps the scripted answer.
    const aiEligible = ai && typed && flow.step === "idle" && result.state.step === "idle" && !reply.card;
    if (aiEligible) {
      try {
        const history = messages
          .slice(-6)
          .filter((m) => m.text)
          .map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text }));
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: clean, history }),
        });
        const data: { reply?: string; handoff?: boolean } = res.ok ? await res.json() : {};
        if (data.reply) reply = { text: data.reply, source: "ai", chips: [{ label: "Book an appointment", value: "book" }] };
        else if (data.handoff) reply = handoff(biz);
      } catch {
        /* keep scripted reply */
      }
    }
    if (sessionId !== session.current) return;
    deliver(reply, startedAt, sessionId);
  }

  function choose(chip: Chip) {
    if (chip.disabled) return;
    send(chip.value, chip.label);
    inputRef.current?.focus({ preventScroll: true });
  }

  function reset() {
    session.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyping(false);
    setStreaming(null);
    setFlow({ step: "idle" });
    setInput("");
    setMessages([GREETING]);
  }

  const last = messages[messages.length - 1];
  const placeholder =
    flow.step === "name" ? "Type your name…" : flow.step === "phone" ? "Type your phone number…" : "Ask a question…";

  return (
    <div className="theme-dark flex h-full flex-col overflow-hidden rounded-xl border border-line-strong bg-[#0e1013] text-ink shadow-[0_40px_120px_-40px_rgba(197,240,44,0.55)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#0e1730] px-4 py-3">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-accent text-xs font-bold text-on-brand">
          {biz.initials}
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0e1730] bg-emerald-400" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{biz.name}</p>
          <p className="truncate text-[11px] text-muted">
            {ai ? "AI answers from the clinic's sample info" : "Scripted answers from the clinic's sample info"}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-line px-3 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          Restart
        </button>
      </div>

      {/* Messages */}
      <div
        ref={listRef}
        className={`space-y-3 overflow-y-auto overscroll-contain px-3 py-5 sm:px-4 ${height}`}
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Conversation with the sample clinic assistant"
        role="log"
        tabIndex={0}
      >
        {messages.map((m) => {
          const isStreaming = streaming?.id === m.id;
          const text = isStreaming ? m.text.slice(0, streaming!.shown) : m.text;
          const done = !isStreaming;
          const isLast = m.id === last.id;
          return (
            <div key={m.id} className="animate-fade-up space-y-2">
              {m.text && (
                <div className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                      m.from === "user" ? "rounded-br-md bg-brand text-on-brand" : "rounded-bl-md bg-white/[0.07] text-ink"
                    }`}
                  >
                    {m.from === "bot" && m.handover && (
                      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                        <PersonIcon />
                        Hand-off to the team
                      </span>
                    )}
                    {m.from === "user" ? <span className="sr-only">You: </span> : <span className="sr-only">Assistant: </span>}
                    {/* Screen readers get the whole message at once, not character by character. */}
                    <span aria-hidden={isStreaming}>{text}</span>
                    {isStreaming && <span className="sr-only">{m.text}</span>}
                    {isStreaming && <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-accent" />}
                    {m.source === "ai" && done && (
                      <span className="mt-1.5 block text-[10px] uppercase tracking-wider text-muted">AI answer · sample data only</span>
                    )}
                  </div>
                </div>
              )}
              {m.card && done && <CardView card={m.card} />}
              {isLast && done && !busy && m.slots && (
                <div className="animate-fade-up" role="group" aria-label="Available times">
                  <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                    {m.slots.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        disabled={s.disabled}
                        onClick={() => choose(s)}
                        aria-label={s.disabled ? `${s.label}, taken` : `Book ${s.label}`}
                        className="rounded-lg border border-accent/35 bg-accent/[0.07] px-2 py-2 text-[13px] font-medium tabular-nums text-accent transition-colors hover:bg-accent/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-white/[0.06] disabled:bg-transparent disabled:text-slate-500 disabled:line-through"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {isLast && done && !busy && m.chips && m.chips.length > 0 && (
                <div className="animate-fade-up flex flex-wrap gap-2 pt-0.5" role="group" aria-label="Suggested replies">
                  {m.chips.map((c) => (
                    <button
                      key={c.value + c.label}
                      type="button"
                      onClick={() => choose(c)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
                        c.value === "cancel" || c.value === "menu"
                          ? "border-line text-muted hover:border-line-strong hover:text-ink"
                          : "border-accent/40 bg-accent/[0.08] text-accent hover:bg-accent/20"
                      }`}
                    >
                      {c.label}
                      {c.note && <span className="text-[11px] font-normal text-muted">· {c.note}</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {typing && (
          <div className="flex">
            <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white/[0.07] px-4 py-3.5">
              <span className="sr-only">Assistant is typing</span>
              {[0, 1, 2].map((i) => (
                <span key={i} aria-hidden="true" className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick replies + input */}
      <div className="space-y-3 border-t border-white/[0.08] bg-[#0a1020] p-3">
        <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3" role="group" aria-label="Common questions">
          {quickChips().map((c) => (
            <button
              key={c.label}
              type="button"
              disabled={busy}
              onClick={() => choose(c)}
              className="shrink-0 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50"
            >
              {c.label}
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
            {flow.step === "name" ? "Your name for the booking" : flow.step === "phone" ? "Your phone number" : "Ask the sample assistant a question"}
          </label>
          <input
            ref={inputRef}
            id={inputId}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            autoComplete={flow.step === "name" ? "name" : flow.step === "phone" ? "tel" : "off"}
            inputMode={flow.step === "phone" ? "tel" : "text"}
            enterKeyHint="send"
            maxLength={200}
            className="min-w-0 flex-1 rounded-full border border-line bg-white/[0.04] px-4 py-2.5 text-[16px] text-ink placeholder:text-slate-500 focus:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 md:text-sm"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-on-brand transition-all hover:bg-[#d4ff3f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
        <DemoDisclosure>
          Sample business, no real bookings are made.{" "}
          {ai
            ? "Typed questions may be answered by an AI model that only sees the sample clinic's information."
            : "Answers are scripted from the sample clinic's information, and nothing you type is sent anywhere."}
        </DemoDisclosure>
      </div>
    </div>
  );
}

function quickChips(): Chip[] {
  return biz.quickReplies.map((q) => ({ label: q, value: /^book/i.test(q) ? "book" : q }));
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M8 2.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM2.5 14c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CardView({ card }: { card: Card }) {
  const shell = "animate-fade-up ml-0 max-w-[92%] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0e1730] text-[13px]";
  if (card.type === "hours") {
    return (
      <div className={shell}>
        <p className="border-b border-white/[0.07] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted">Opening hours</p>
        <dl className="divide-y divide-white/[0.05] px-3.5">
          {DAY_ORDER.map((k) => {
            const h = biz.hours[k];
            return (
              <div key={k} className="flex justify-between gap-6 py-1.5">
                <dt className="text-muted">{DAY_NAMES[k]}</dt>
                <dd className={`tabular-nums ${h ? "" : "text-slate-500"}`}>{h ? `${fmtTime(h.open)}–${fmtTime(h.close)}` : "Closed"}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    );
  }
  if (card.type === "prices") {
    return (
      <div className={shell}>
        <p className="border-b border-white/[0.07] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted">Sample price list</p>
        <ul className="divide-y divide-white/[0.05] px-3.5">
          {biz.services.map((s) => (
            <li key={s.id} className="flex items-baseline justify-between gap-4 py-2">
              <span>
                {s.name}
                <span className="block text-[11px] text-muted">{s.minutes} min</span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums">{formatPrice(biz, s)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (card.type === "booking") {
    const svc = serviceById(biz, card.serviceId)!;
    return (
      <div className={`${shell} border-emerald-300/25`} role="group" aria-label="Booking summary">
        <div className="flex items-center gap-2.5 border-b border-white/[0.07] bg-emerald-300/[0.06] px-3.5 py-2.5">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="font-semibold text-emerald-100">Booking confirmed (demo)</p>
          <span className="ml-auto whitespace-nowrap font-mono text-[11px] text-muted">{card.ref}</span>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 px-3.5 py-3">
          <dt className="text-muted">Name</dt>
          <dd>{card.name}</dd>
          <dt className="text-muted">Treatment</dt>
          <dd>{svc.name}</dd>
          <dt className="text-muted">When</dt>
          <dd>
            {dayLabel(card.date, true)}, {fmtTime(card.time)}
          </dd>
          <dt className="text-muted">Length</dt>
          <dd>{svc.minutes} minutes</dd>
          <dt className="text-muted">Price</dt>
          <dd>{formatPrice(biz, svc)}</dd>
          <dt className="text-muted">Where</dt>
          <dd>{biz.address}</dd>
        </dl>
        <p className="border-t border-white/[0.07] px-3.5 py-2 text-[11px] leading-snug text-amber-100/80">
          Demo only: no appointment was made and nothing was stored. A real setup would add it to the clinic&apos;s calendar and
          send a confirmation and reminder.
        </p>
      </div>
    );
  }
  return (
    <div className={shell} role="group" aria-label="Call-back request">
      <div className="flex items-center gap-2.5 px-3.5 py-3">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
          <PersonIcon />
        </span>
        <div>
          <p className="font-semibold">Call-back request (demo)</p>
          <p className="text-[12px] text-muted">
            Number: <span className="tabular-nums text-ink">{card.phone}</span>. Not sent anywhere.
          </p>
        </div>
      </div>
    </div>
  );
}
