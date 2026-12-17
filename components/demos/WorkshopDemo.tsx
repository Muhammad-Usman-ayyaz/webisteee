"use client";

import { useMemo, useState } from "react";
import { workshopServices, workshopSlots } from "@/lib/demo-data";
import { BrowserFrame, DemoDisclosure } from "./DemoShell";

function nextWorkdays(count: number) {
  const out: { key: string; day: string; date: string }[] = [];
  const d = new Date();
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue; // closed Sundays
    out.push({
      key: d.toISOString().slice(0, 10),
      day: d.toLocaleDateString("en-GB", { weekday: "short" }),
      date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
    });
  }
  return out;
}

// Deterministic "taken" slots so the grid looks lived-in.
const taken = (dayIdx: number, slotIdx: number) => (dayIdx * 3 + slotIdx * 5) % 7 === 0;

export default function WorkshopDemo() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string | null>(null);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const days = useMemo(() => nextWorkdays(5), []);
  const svc = workshopServices.find((s) => s.id === service);

  const restart = () => {
    setStep(0);
    setService(null);
    setSlot(null);
    setDay(0);
  };

  return (
    <BrowserFrame url="ridgeway-motors.example">
      <div className="relative">
        {/* Fictional site header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3 text-[12px]">
          <span className="font-semibold tracking-tight">Ridgeway Motors</span>
          <span className="hidden gap-5 text-muted sm:flex">
            <span>Services</span>
            <span>Prices</span>
            <span>Reviews</span>
            <span>Contact</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-[1fr_1.15fr] md:p-7">
          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Independent garage</p>
            <p className="mt-3 text-[1.7rem] font-semibold leading-[1.1] tracking-tight">Honest repairs. Booked in a minute.</p>
            <p className="mt-3 text-[13px] text-muted">
              Pick a service and a time that suits you. We confirm by text and send a reminder the day before.
            </p>
            <ul className="mt-5 space-y-1.5 text-[12px] text-muted">
              {["Fixed prices shown upfront", "Courtesy updates by text", "Open Monday to Saturday"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Booking widget */}
          <div className="rounded-lg border border-line bg-raised/70 p-4" aria-live="polite">
            <ol className="mb-4 flex items-center gap-2 text-[11px]" aria-label="Booking steps">
              {["Service", "Time", "Confirm"].map((s, i) => (
                <li key={s} className="flex flex-1 items-center gap-2" aria-current={step === i ? "step" : undefined}>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold transition-colors ${
                      step > i ? "bg-accent text-[#07090b]" : step === i ? "bg-brand text-on-brand" : "bg-white/10 text-muted"
                    }`}
                  >
                    {step > i ? "✓" : i + 1}
                  </span>
                  <span className={step >= i ? "text-ink" : "text-muted"}>{s}</span>
                  {i < 2 && <span className="h-px flex-1 bg-white/10" aria-hidden="true" />}
                </li>
              ))}
            </ol>

            {step === 0 && (
              <div className="animate-fade-up grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Choose a service">
                {workshopServices.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={service === s.id}
                    onClick={() => {
                      setService(s.id);
                      setStep(1);
                    }}
                    className={`rounded-md border p-3 text-left transition-all hover:-translate-y-0.5 ${
                      service === s.id ? "border-accent/60 bg-accent/10" : "border-line bg-white/[0.03] hover:border-line-strong"
                    }`}
                  >
                    <span className="block text-[13px] font-medium">{s.name}</span>
                    <span className="mt-0.5 block text-[11px] text-muted">{s.time} · {s.price}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="animate-fade-up">
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto" role="group" aria-label="Choose a day">
                  {days.map((d, i) => (
                    <button
                      key={d.key}
                      type="button"
                      aria-pressed={day === i}
                      onClick={() => {
                        setDay(i);
                        setSlot(null);
                      }}
                      className={`min-w-[56px] flex-1 rounded-md border px-2 py-1.5 text-center transition-colors ${
                        day === i ? "border-brand bg-brand/20" : "border-line hover:border-line-strong"
                      }`}
                    >
                      <span className="block text-[10px] text-muted">{d.day}</span>
                      <span className="block text-[12px] font-medium">{d.date}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-1.5" role="group" aria-label="Choose a time">
                  {workshopSlots.map((t, si) => {
                    const off = taken(day, si);
                    return (
                      <button
                        key={t}
                        type="button"
                        disabled={off}
                        aria-pressed={slot === t}
                        onClick={() => setSlot(t)}
                        className={`rounded-md border py-2 text-[12px] tabular-nums transition-colors disabled:cursor-not-allowed disabled:line-through disabled:opacity-35 ${
                          slot === t ? "border-accent bg-accent/15 text-accent" : "border-line hover:border-line-strong"
                        }`}
                      >
                        {t}
                        {off && <span className="sr-only"> (taken)</span>}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex justify-between gap-2">
                  <button type="button" onClick={() => setStep(0)} className="rounded-md px-3 py-2 text-[12px] text-muted hover:text-ink">
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!slot}
                    onClick={() => setStep(2)}
                    className="rounded-md bg-brand px-4 py-2 text-[12px] font-semibold text-on-brand transition-opacity disabled:opacity-40"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 2 && svc && slot && (
              <div className="animate-fade-up">
                <dl className="divide-y divide-line rounded-md border border-line text-[13px]">
                  {[
                    ["Service", svc.name],
                    ["When", `${days[day].day} ${days[day].date}, ${slot}`],
                    ["Estimate", svc.price],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 px-3 py-2">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex justify-between gap-2">
                  <button type="button" onClick={() => setStep(1)} className="rounded-md px-3 py-2 text-[12px] text-muted hover:text-ink">
                    Back
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="rounded-md bg-brand px-4 py-2 text-[12px] font-semibold text-on-brand">
                    Confirm booking
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-up py-3 text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="mt-3 text-[14px] font-semibold">Booking request received</p>
                <p className="mt-1 text-[12px] text-muted">
                  In a real site the garage gets the booking and you get a text. In this demo nothing was sent.
                </p>
                <button type="button" onClick={restart} className="mt-4 rounded-md border border-line px-3 py-1.5 text-[12px] text-muted hover:text-ink">
                  Start again
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="px-5 pb-5 md:px-7">
          <DemoDisclosure>Fictional garage. The booking flow works, but nothing is sent or stored.</DemoDisclosure>
        </div>
      </div>
    </BrowserFrame>
  );
}
