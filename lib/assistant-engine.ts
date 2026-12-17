/**
 * Scripted assistant engine: keyword matching with typo tolerance, plus an in-chat booking
 * flow. It answers only from a DemoBusiness object (see lib/demo-clinic.ts), runs entirely
 * in the browser and stores nothing.
 */
import type { BusinessService, DayKey, DemoBusiness } from "./demo-clinic";

export type Chip = { label: string; value: string; disabled?: boolean; note?: string };

export type Card =
  | { type: "hours" }
  | { type: "prices" }
  | { type: "booking"; serviceId: string; date: string; time: string; name: string; ref: string }
  | { type: "callback"; phone: string };

export type BotReply = {
  text: string;
  chips?: Chip[];
  /** Chips that are time slots: shown as a grid, with taken ones disabled. */
  slots?: Chip[];
  card?: Card;
  handover?: boolean;
  source?: "ai" | "script";
};

export type FlowState =
  | { step: "idle" }
  | { step: "service" }
  | { step: "day"; serviceId: string }
  | { step: "time"; serviceId: string; date: string }
  | { step: "name"; serviceId: string; date: string; time: string }
  | { step: "phone" };

export type EngineResult = { reply: BotReply; state: FlowState; /** true if nothing matched */ unknown?: boolean };

/* ------------------------------------------------------------------ text helpers */

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9:'\s]/g, " ")
    .replace(/'/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function lev(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur.push(v);
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** Does a single token match a keyword, allowing small typos and word endings? */
function tokenMatches(tok: string, kw: string) {
  if (tok === kw) return true;
  if (kw.length < 4 || tok.length < 3) return false;
  if (tok.startsWith(kw) && tok.length - kw.length <= 3) return true; // park -> parking
  if (tok[0] !== kw[0]) return false; // typos rarely change the first letter ("there" is not "where")
  const allowed = kw.length >= 7 ? 2 : 1;
  return lev(tok, kw, allowed) <= allowed;
}

/** True if the keyword (single word or phrase) appears in the text. */
function hasKeyword(text: string, tokens: string[], kw: string) {
  const k = normalize(kw);
  if (k.includes(" ")) {
    if (` ${text} `.includes(` ${k} `)) return true;
    // Loose phrase match (words in any order) only when every word carries meaning.
    const parts = k.split(" ");
    return parts.every((p) => p.length >= 3) && parts.every((p) => tokens.some((t) => tokenMatches(t, p)));
  }
  return tokens.some((t) => tokenMatches(t, k));
}

function score(text: string, tokens: string[], keywords: string[], weight = 1) {
  let s = 0;
  for (const kw of keywords) if (hasKeyword(text, tokens, kw)) s += weight;
  return s;
}

/* ------------------------------------------------------------------ time helpers */

const DAY_KEYS: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_NAMES: Record<DayKey, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
};

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** "08:30" -> "8:30" */
export const fmtTime = (t: string) => t.replace(/^0/, "");

const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromIso = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const dayLabel = (iso: string, long = false) =>
  fromIso(iso).toLocaleDateString("en-GB", long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" });

export function formatPrice(biz: DemoBusiness, s: BusinessService) {
  if (s.price === null) return "Free";
  return `${s.priceNote ? s.priceNote + " " : ""}${biz.currency}${s.price}`;
}

export function hoursText(biz: DemoBusiness, key: DayKey) {
  const h = biz.hours[key];
  if (!h) return "closed";
  return `${fmtTime(h.open)} to ${fmtTime(h.close)}`;
}

/** Next open days, starting tomorrow. */
export function openDays(biz: DemoBusiness, now: Date) {
  const out: string[] = [];
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = 1; out.length < biz.daysAhead && i < 30; i++) {
    d.setDate(d.getDate() + 1);
    if (biz.hours[DAY_KEYS[d.getDay()]]) out.push(isoDate(d));
  }
  return out;
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // Final avalanche so similar strings ("10:00", "10:30") spread out evenly.
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

/** Slots that fit the service length inside opening hours, a few marked as taken. */
export function slotsFor(biz: DemoBusiness, iso: string, minutes: number) {
  const h = biz.hours[DAY_KEYS[fromIso(iso).getDay()]];
  if (!h) return [];
  const open = toMin(h.open);
  const close = toMin(h.close);
  const bs = h.breakStart ? toMin(h.breakStart) : -1;
  const be = h.breakEnd ? toMin(h.breakEnd) : -1;
  const slots: { time: string; taken: boolean }[] = [];
  for (let t = open; t + minutes <= close; t += biz.slotStepMinutes) {
    if (bs >= 0 && t < be && t + minutes > bs) continue;
    slots.push({ time: toTime(t), taken: hash(`${iso}|${toTime(t)}`) < biz.takenRatio });
  }
  // Always leave a choice.
  let free = slots.filter((s) => !s.taken).length;
  for (const s of slots) {
    if (free >= 3) break;
    if (s.taken) {
      s.taken = false;
      free++;
    }
  }
  return slots;
}

/** Weekday named in the text: exact names or abbreviations first, then a one-letter typo. */
function matchDays(tokens: string[]) {
  const keys = Object.keys(DAY_NAMES) as DayKey[];
  const exact = keys.filter((k) => {
    const n = DAY_NAMES[k].toLowerCase();
    return tokens.some((t) => t === n || t === n + "s" || t === n.slice(0, 3) || (n.startsWith(t) && t.length >= 4));
  });
  if (exact.length) return exact;
  return keys.filter((k) => tokens.some((t) => t.length >= 5 && lev(t, DAY_NAMES[k].toLowerCase(), 1) <= 1));
}

/* ------------------------------------------------------------------ intents */

const INTENTS = {
  book: { w: 3, kw: ["book", "booking", "appointment", "appt", "reserve", "schedule", "slot", "availability", "available", "see the dentist", "come in", "make an appointment"] },
  hours: { w: 2, kw: ["open", "opening", "hours", "close", "closing", "closed", "weekend", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "today", "tomorrow", "late"] },
  when: { w: 1, kw: ["when", "time", "times"] },
  prices: { w: 2, kw: ["price", "prices", "pricing", "cost", "costs", "how much", "fee", "fees", "charge", "expensive", "cheap", "rates", "quote", "list"] },
  services: { w: 2, kw: ["services", "treatments", "treatment", "offer", "do you do", "provide", "menu"] },
  location: { w: 2, kw: ["where", "address", "location", "located", "directions", "map", "street", "find you", "get there"] },
  contact: { w: 2, kw: ["phone", "call", "number", "email", "contact", "speak", "human", "person", "someone", "receptionist", "staff", "real person"] },
  thanks: { w: 2, kw: ["thanks", "thank", "thx", "cheers", "great", "perfect", "bye", "goodbye", "awesome"] },
} as const;

const GREETING = /^(hi+|hello+|hey+|hiya|yo|salam|assalam[ou]* ?alaikum|good (morning|afternoon|evening)|howdy)\b/;
const CANCEL = /^(cancel|stop|never ?mind|nevermind|quit|exit|start over|restart|no thanks|forget it)\b/;

/* ------------------------------------------------------------------ replies */

function serviceChips(biz: DemoBusiness): Chip[] {
  return biz.services.map((s) => ({ label: s.name, note: formatPrice(biz, s), value: `svc:${s.id}` }));
}

function dayChips(biz: DemoBusiness, now: Date): Chip[] {
  return openDays(biz, now).map((iso, i) => ({
    label: dayLabel(iso),
    note: i === 0 ? "Tomorrow" : undefined,
    value: `day:${iso}`,
  }));
}

function slotChips(biz: DemoBusiness, iso: string, svc: BusinessService): Chip[] {
  return slotsFor(biz, iso, svc.minutes).map((s) => ({
    label: fmtTime(s.time),
    value: `time:${s.time}`,
    disabled: s.taken,
    note: s.taken ? "Taken" : undefined,
  }));
}

const CANCEL_CHIP: Chip = { label: "Cancel booking", value: "cancel" };
const MENU_CHIPS: Chip[] = [
  { label: "Book an appointment", value: "book" },
  { label: "Prices", value: "Prices" },
  { label: "Opening hours", value: "Opening hours" },
];

function askService(biz: DemoBusiness): BotReply {
  return { text: "Happy to help you book. Which treatment is it for?", chips: [...serviceChips(biz), CANCEL_CHIP] };
}

function askDay(biz: DemoBusiness, svc: BusinessService, now: Date): BotReply {
  return {
    text: `${svc.name} (${svc.minutes} min, ${formatPrice(biz, svc)}). Which day suits you?`,
    chips: [...dayChips(biz, now), CANCEL_CHIP],
  };
}

function askTime(biz: DemoBusiness, svc: BusinessService, iso: string): BotReply {
  return {
    text: `These are the times on ${dayLabel(iso, true)}. Greyed-out times are already taken.`,
    slots: slotChips(biz, iso, svc),
    chips: [{ label: "Pick another day", value: "back:day" }, CANCEL_CHIP],
  };
}

function askName(time: string, iso: string): BotReply {
  return {
    text: `${fmtTime(time)} on ${dayLabel(iso, true)} is free. What name should I put the booking under?`,
    chips: [CANCEL_CHIP],
  };
}

export function handoff(biz: DemoBusiness): BotReply {
  return {
    text: `I'm not sure about that one, and I'd rather not guess. Leave your number and the ${biz.shortName} team will call you back.`,
    handover: true,
    chips: [
      { label: "Leave my number", value: "callback" },
      { label: "Ask something else", value: "menu" },
    ],
  };
}

function hoursReply(biz: DemoBusiness, text: string, tokens: string[], now: Date): BotReply {
  let asked = matchDays(tokens);
  if (!asked.length && /\b(today|tonight)\b/.test(text)) asked = [DAY_KEYS[now.getDay()]];
  if (!asked.length && /\b(tomorrow|tmrw|tmr)\b/.test(text)) asked = [DAY_KEYS[(now.getDay() + 1) % 7]];
  if (asked.length === 1) {
    const k = asked[0];
    const h = biz.hours[k];
    return {
      text: h
        ? `On ${DAY_NAMES[k]} we're open ${hoursText(biz, k)}${h.breakStart ? `, with a break from ${fmtTime(h.breakStart)} to ${fmtTime(h.breakEnd!)}` : ""}.`
        : `We're closed on ${DAY_NAMES[k]}s. If it's urgent, ask me about emergencies.`,
      chips: [{ label: "Book an appointment", value: "book" }],
    };
  }
  return {
    text: `Here are our opening hours. ${biz.timezoneNote}`,
    card: { type: "hours" },
    chips: [{ label: "Book an appointment", value: "book" }],
  };
}

function serviceReply(biz: DemoBusiness, svc: BusinessService): BotReply {
  return {
    text: `${svc.name}: ${formatPrice(biz, svc)}, about ${svc.minutes} minutes. ${svc.description}`,
    chips: [{ label: `Book ${svc.name.toLowerCase()}`, value: `book:${svc.id}` }, { label: "All prices", value: "Prices" }],
  };
}

/* ------------------------------------------------------------------ matching */

type Match =
  | { kind: "faq"; id: string }
  | { kind: "service"; id: string }
  | { kind: keyof typeof INTENTS }
  | { kind: "greeting" };

function classify(biz: DemoBusiness, text: string, tokens: string[]) {
  // Order matters on ties: specific answers (FAQs, services) beat generic intents.
  const scores: { m: Match; s: number }[] = [];
  for (const f of biz.faqs) scores.push({ m: { kind: "faq", id: f.id }, s: score(text, tokens, f.keywords, 2) });
  for (const s of biz.services) scores.push({ m: { kind: "service", id: s.id }, s: score(text, tokens, s.keywords, 2) });
  for (const [k, v] of Object.entries(INTENTS)) scores.push({ m: { kind: k as keyof typeof INTENTS }, s: score(text, tokens, [...v.kw], v.w) });
  return scores;
}

function best(scores: { m: Match; s: number }[], kinds?: string[]) {
  const pool = kinds ? scores.filter((x) => kinds.includes(x.m.kind)) : scores;
  return pool.reduce<{ m: Match; s: number } | null>((a, b) => (b.s > (a?.s ?? 0) ? b : a), null);
}

function findService(biz: DemoBusiness, text: string, tokens: string[]) {
  const b = best(classify(biz, text, tokens), ["service"]);
  return b && b.s >= 2 ? biz.services.find((s) => s.id === (b.m as { id: string }).id) : undefined;
}

function parseDay(biz: DemoBusiness, text: string, tokens: string[], now: Date) {
  const days = openDays(biz, now);
  if (/\b(first|earliest|soonest|next available|asap|tomorrow|tmrw|tmr)\b/.test(text)) {
    if (/tom|tmr/.test(text)) {
      const t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      return { iso: isoDate(t), open: days.includes(isoDate(t)) };
    }
    return { iso: days[0], open: true };
  }
  const named = matchDays(tokens);
  if (named.length === 1) {
    const k = named[0];
    const iso = days.find((d) => DAY_KEYS[fromIso(d).getDay()] === k);
    return iso ? { iso, open: true } : { iso: null, open: false, day: DAY_NAMES[k] };
  }
  const num = text.match(/\b([0-3]?\d)(st|nd|rd|th)?\b/);
  if (num) {
    const iso = days.find((d) => fromIso(d).getDate() === Number(num[1]));
    if (iso) return { iso, open: true };
  }
  return null;
}

function parseTime(text: string) {
  if (/\b(first|earliest)\b/.test(text)) return "first";
  if (/\bmorning\b/.test(text)) return "morning";
  if (/\bafternoon|evening\b/.test(text)) return "afternoon";
  const m = text.match(/\b(\d{1,2})(?::|\s)?(\d{2})?\s*(am|pm)?\b/);
  if (!m) return null;
  let h = Number(m[1]);
  const min = m[2] ? Number(m[2]) : 0;
  if (h > 23 || min > 59) return null;
  if (m[3] === "pm" && h < 12) h += 12;
  if (m[3] === "am" && h === 12) h = 0;
  if (!m[3] && h >= 1 && h <= 7) h += 12; // "3" almost always means 3pm at a clinic
  return toTime(h * 60 + min);
}

function extractName(raw: string) {
  const cleaned = raw
    .trim()
    .replace(/^(my name is|my name's|name is|name:|it's|its|i am|i'm|im|this is|call me|put it under|under)\s+/i, "")
    .replace(/[.!]+$/, "")
    .trim();
  if (cleaned.length < 2 || cleaned.length > 40 || !/[a-zA-ZÀ-ɏ]/.test(cleaned) || /\d{3,}/.test(cleaned)) return null;
  return cleaned.replace(/\b\p{L}/gu, (c) => c.toUpperCase());
}

function bookingRef(seed: string) {
  return "BS-" + Math.floor(hash(seed) * 9000 + 1000);
}

/* ------------------------------------------------------------------ main entry */

/**
 * Answers a message. `input` is either text the visitor typed or a chip value
 * (book, svc:<id>, day:<iso>, time:<HH:MM>, cancel, callback, menu, back:day).
 */
export function respond(biz: DemoBusiness, state: FlowState, input: string, now: Date = new Date()): EngineResult {
  const raw = input.trim();
  const text = normalize(raw);
  const tokens = text.split(" ").filter(Boolean);
  const svcById = (id: string) => biz.services.find((s) => s.id === id)!;

  // --- Commands from chips
  if (raw === "menu") return { state: { step: "idle" }, reply: { text: "Sure. What would you like to know?", chips: MENU_CHIPS } };
  if (raw === "cancel" || (state.step !== "idle" && CANCEL.test(text)))
    return { state: { step: "idle" }, reply: { text: "No problem, I've stopped that. Anything else I can help with?", chips: MENU_CHIPS } };
  if (raw === "callback")
    return { state: { step: "phone" }, reply: { text: "What's the best number to reach you on? (Demo: nothing is sent or stored.)", chips: [{ label: "Never mind", value: "cancel" }] } };
  if (raw === "book") return { state: { step: "service" }, reply: askService(biz) };
  if (raw.startsWith("book:")) {
    const svc = svcById(raw.slice(5));
    return { state: { step: "day", serviceId: svc.id }, reply: askDay(biz, svc, now) };
  }
  if (raw.startsWith("svc:")) {
    const svc = svcById(raw.slice(4));
    return { state: { step: "day", serviceId: svc.id }, reply: askDay(biz, svc, now) };
  }
  if (raw === "back:day" && (state.step === "time" || state.step === "name")) {
    const svc = svcById(state.serviceId);
    return { state: { step: "day", serviceId: svc.id }, reply: askDay(biz, svc, now) };
  }
  if (raw.startsWith("day:") && (state.step === "day" || state.step === "time")) {
    const iso = raw.slice(4);
    const svc = svcById(state.serviceId);
    return { state: { step: "time", serviceId: svc.id, date: iso }, reply: askTime(biz, svc, iso) };
  }
  if (raw.startsWith("time:") && state.step === "time") {
    const time = raw.slice(5);
    return { state: { ...state, step: "name", time }, reply: askName(time, state.date) };
  }

  // --- Typed text inside a flow step
  if (state.step === "name") {
    const name = extractName(raw);
    if (!name || raw.includes("?"))
      return { state, reply: { text: "Sorry, I didn't catch a name there. What name should the booking be under?", chips: [CANCEL_CHIP] } };
    const ref = bookingRef(`${state.date}${state.time}${name}`);
    return {
      state: { step: "idle" },
      reply: {
        text: `You're all set, ${name.split(" ")[0]}. Here's your booking summary.`,
        card: { type: "booking", serviceId: state.serviceId, date: state.date, time: state.time, name, ref },
        chips: [{ label: "Book another", value: "book" }, { label: "Cancellation policy", value: "How do I cancel?" }],
      },
    };
  }

  if (state.step === "phone") {
    const digits = raw.replace(/[^\d]/g, "");
    if (digits.length >= 7 && digits.length <= 15 && !/[a-z]{3,}/i.test(raw))
      return {
        state: { step: "idle" },
        reply: {
          text: "Thanks. In a real setup the clinic would get your number and question right away and call you back during opening hours.",
          card: { type: "callback", phone: raw },
          chips: MENU_CHIPS,
        },
      };
    if (digits.length === 0 && !raw.includes("?") && tokens.length > 2) {
      // Probably a question: fall through to normal matching below, leaving the phone step.
      state = { step: "idle" };
    } else {
      return { state, reply: { text: "That doesn't look like a phone number. Please type it with digits only, for example 0300 1234567.", chips: [{ label: "Never mind", value: "cancel" }] } };
    }
  }

  if (state.step === "service") {
    const svc = findService(biz, text, tokens);
    if (svc) return { state: { step: "day", serviceId: svc.id }, reply: askDay(biz, svc, now) };
  }

  if (state.step === "day") {
    const svc = svcById(state.serviceId);
    const d = parseDay(biz, text, tokens, now);
    if (d?.iso && d.open) return { state: { step: "time", serviceId: svc.id, date: d.iso }, reply: askTime(biz, svc, d.iso) };
    if (d && !d.open)
      return { state, reply: { ...askDay(biz, svc, now), text: `We're closed${"day" in d && d.day ? ` on ${d.day}` : " that day"}. These days have space:` } };
    const other = findService(biz, text, tokens);
    if (other && other.id !== svc.id) return { state: { step: "day", serviceId: other.id }, reply: askDay(biz, other, now) };
  }

  if (state.step === "time") {
    const svc = svcById(state.serviceId);
    const want = parseTime(text);
    const slots = slotsFor(biz, state.date, svc.minutes);
    const free = slots.filter((s) => !s.taken);
    if (want) {
      let pick: string | undefined;
      if (want === "first") pick = free[0]?.time;
      else if (want === "morning") pick = free.find((s) => toMin(s.time) < 720)?.time;
      else if (want === "afternoon") pick = free.find((s) => toMin(s.time) >= 720)?.time;
      else {
        const exact = slots.find((s) => s.time === want);
        if (exact && !exact.taken) pick = exact.time;
        else {
          const near = [...free].sort((a, b) => Math.abs(toMin(a.time) - toMin(want)) - Math.abs(toMin(b.time) - toMin(want)))[0];
          return {
            state,
            reply: {
              text: `${fmtTime(want)} ${exact ? "is already taken" : "isn't available that day"}. The closest free time is ${fmtTime(near.time)}. Would that work?`,
              slots: slotChips(biz, state.date, svc),
              chips: [{ label: "Pick another day", value: "back:day" }, CANCEL_CHIP],
            },
          };
        }
      }
      if (pick) return { state: { ...state, step: "name", time: pick }, reply: askName(pick, state.date) };
    }
    const d = parseDay(biz, text, tokens, now);
    if (d?.iso && d.open && d.iso !== state.date) return { state: { ...state, date: d.iso }, reply: askTime(biz, svc, d.iso) };
  }

  // --- General questions
  const scores = classify(biz, text, tokens);
  const top = best(scores);
  const topBook = scores.find((x) => x.m.kind === "book")!.s;
  const svcMatch = best(scores, ["service"]);
  const inFlow = state.step !== "idle";

  // While booking, answer the side question and then return to the current step.
  const resume = (r: BotReply): EngineResult => {
    if (!inFlow) return { state, reply: r };
    const step =
      state.step === "service" ? askService(biz)
      : state.step === "day" ? askDay(biz, svcById(state.serviceId), now)
      : state.step === "time" ? askTime(biz, svcById(state.serviceId), state.date)
      : null;
    return {
      state,
      reply: step ? { ...r, text: `${r.text}\n\nShall we carry on with your booking?`, chips: step.chips, slots: step.slots } : r,
    };
  };

  if (topBook >= 3 && !inFlow) {
    if (svcMatch && svcMatch.s >= 2) {
      const svc = svcById((svcMatch.m as { id: string }).id);
      return { state: { step: "day", serviceId: svc.id }, reply: askDay(biz, svc, now) };
    }
    return { state: { step: "service" }, reply: askService(biz) };
  }

  if (!top || top.s < 2) {
    if (GREETING.test(text) && !inFlow)
      return {
        state,
        reply: { text: `Hello! I'm the ${biz.shortName} assistant. I can tell you about opening hours, prices and treatments, or book you in.`, chips: MENU_CHIPS },
      };
    if (inFlow) {
      const prompts: Record<string, string> = {
        service: "Which treatment would you like? Tap one below or type its name.",
        day: "Which day would you like? Tap a day, or type something like \"Tuesday\" or \"tomorrow\".",
        time: "Which time would you like? Tap a free time, or type one like \"10:30\".",
      };
      const r = resume({ text: "" });
      return { state, reply: { ...r.reply, text: prompts[state.step] ?? r.reply.text } };
    }
    return { state, reply: handoff(biz), unknown: true };
  }

  // Answers a single matched topic, as a plain reply (no booking-flow resume wrapper).
  const priceScore = scores.find((x) => x.m.kind === "prices")!.s;
  function answerForMatch(m: Match): BotReply {
    if (svcMatch && svcMatch.s >= 2 && (m.kind === "prices" || m.kind === "service" || m.kind === "services")) {
      return serviceReply(biz, svcById((svcMatch.m as { id: string }).id));
    }
    switch (m.kind) {
      case "faq": {
        const f = biz.faqs.find((x) => x.id === m.id)!;
        const extra: Chip[] =
          f.id === "emergencies" ? [{ label: "Book an emergency slot", value: "book:emergency" }]
          : f.id === "first-visit" ? [{ label: "Book a check-up", value: "book:checkup" }]
          : f.id === "insurance" ? [{ label: "Prices", value: "Prices" }]
          : [];
        return { text: f.answer, chips: [...extra, { label: "Book an appointment", value: "book" }].slice(0, 2) };
      }
      case "prices":
      case "services":
        return {
          text: priceScore >= 2 ? "Here's our sample price list. The dentist confirms any treatment price with you before starting." : "These are the treatments we offer:",
          card: { type: "prices" },
          chips: [{ label: "Book an appointment", value: "book" }],
        };
      case "hours":
      case "when":
        return hoursReply(biz, text, tokens, now);
      case "location":
        return {
          text: `We're at ${biz.address}. There's free patient parking behind the building.`,
          chips: [{ label: "Opening hours", value: "Opening hours" }, { label: "Book an appointment", value: "book" }],
        };
      case "contact":
        return {
          text: `You can call reception on ${biz.phone} during opening hours, or email ${biz.email}. Or leave your number and the team will call you back.`,
          chips: [{ label: "Leave my number", value: "callback" }, { label: "Opening hours", value: "Opening hours" }],
        };
      case "thanks":
        return { text: "You're welcome! Is there anything else I can help with?", chips: MENU_CHIPS };
      case "service":
        return serviceReply(biz, svcById(m.id));
      case "book":
        return askService(biz);
      default:
        return handoff(biz);
    }
  }

  // Which "bucket" a match belongs to, so two keyword hits for the same topic (e.g. "prices"
  // and a specific service) don't get answered twice.
  function topicBucket(m: Match): string {
    if (m.kind === "faq") return `faq:${m.id}`;
    if (m.kind === "service" || m.kind === "prices" || m.kind === "services") return "service-or-prices";
    if (m.kind === "hours" || m.kind === "when") return "hours";
    return m.kind;
  }

  const ANSWERABLE = new Set(["faq", "service", "prices", "services", "hours", "when", "location", "contact"]);
  const m = top.m;

  // A message can ask two or more things at once ("how much is a check up and can I park
  // there"). Answer every distinct topic that scored highly enough, not just the top one.
  const seenBuckets = new Set<string>();
  const topics: Match[] = [];
  for (const item of [...scores].sort((a, b) => b.s - a.s)) {
    if (item.s < 2 || !ANSWERABLE.has(item.m.kind)) continue;
    const bucket = topicBucket(item.m);
    if (seenBuckets.has(bucket)) continue;
    seenBuckets.add(bucket);
    topics.push(item.m);
    if (topics.length >= 3) break;
  }

  if (topics.length > 1) {
    const parts = topics.map(answerForMatch);
    const chips: Chip[] = [];
    const seenChips = new Set<string>();
    for (const p of parts) {
      for (const c of p.chips ?? []) {
        const key = c.value + c.label;
        if (!seenChips.has(key)) {
          seenChips.add(key);
          chips.push(c);
        }
      }
    }
    const card = parts.find((p) => p.card)?.card;
    return resume({ text: parts.map((p) => p.text).join("\n\n"), chips: chips.slice(0, 4), card });
  }

  return resume(answerForMatch(m));
}

export function serviceById(biz: DemoBusiness, id: string) {
  return biz.services.find((s) => s.id === id);
}

export const DAY_ORDER: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
export { DAY_NAMES };

/** Plain-text summary of the business, used as the only knowledge for the optional AI mode. */
export function businessFacts(biz: DemoBusiness) {
  const hours = DAY_ORDER.map((k) => {
    const h = biz.hours[k];
    return `- ${DAY_NAMES[k]}: ${h ? `${h.open}-${h.close}${h.breakStart ? ` (break ${h.breakStart}-${h.breakEnd})` : ""}` : "closed"}`;
  }).join("\n");
  const services = biz.services
    .map((s) => `- ${s.name}: ${formatPrice(biz, s)}, ${s.minutes} min. ${s.description}`)
    .join("\n");
  const faqs = biz.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");
  return `Business: ${biz.name}, a ${biz.kind}. This is a fictional sample business for a demo.
Address: ${biz.address}
Phone: ${biz.phone}
Email: ${biz.email}

Opening hours (${biz.timezoneNote}):
${hours}

Services and sample prices:
${services}

Frequently asked questions:
${faqs}`;
}
