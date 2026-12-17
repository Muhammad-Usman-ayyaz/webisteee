"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { services } from "@/lib/content";
import ServiceIcon from "./ServiceIcon";
import ServicePreview from "./ServicePreview";
import { Arrow } from "../Button";

/** Interactive services: a tab list (arrow keys work) driving a detail panel with a live preview. */
export default function ServicesExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = i;
    if (e.key in keys) next = (i + keys[e.key] + services.length) % services.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = services.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div data-reveal className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
      <div role="tablist" aria-label="Services" aria-orientation="vertical" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {services.map((svc, i) => {
          const on = i === active;
          return (
            <button
              key={svc.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`svc-tab-${svc.slug}`}
              aria-selected={on}
              aria-controls="svc-panel"
              tabIndex={on ? 0 : -1}
              data-active={on}
              onClick={() => setActive(i)}
              onMouseEnter={() => window.matchMedia("(pointer: fine)").matches && setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group relative flex shrink-0 items-center gap-4 rounded-lg border px-4 py-3 text-left transition-all duration-300 lg:px-5 lg:py-4 ${
                on ? "border-line-strong bg-raised/80 shadow-[0_10px_40px_-20px_rgba(197,240,44,0.8)]" : "border-transparent hover:bg-white/[0.03]"
              }`}
            >
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-md border transition-colors duration-300 ${
                  on ? "border-brand/50 bg-brand/15 text-accent" : "border-line text-muted group-hover:text-ink"
                }`}
              >
                <ServiceIcon kind={svc.icon} />
              </span>
              <span className="min-w-0">
                <span className="hidden font-mono text-[11px] text-muted lg:block">0{i + 1}</span>
                <span className={`block whitespace-nowrap font-medium transition-colors lg:text-lg ${on ? "text-ink" : "text-muted group-hover:text-ink"}`}>
                  <span className="lg:hidden">{svc.short}</span>
                  <span className="hidden lg:inline">{svc.title}</span>
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`ml-auto hidden h-px bg-gradient-to-r from-accent to-transparent transition-all duration-500 lg:block ${on ? "w-14 opacity-100" : "w-0 opacity-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div
        id="svc-panel"
        role="tabpanel"
        aria-labelledby={`svc-tab-${s.slug}`}
        className="spotlight relative overflow-hidden rounded-xl border border-line bg-gradient-to-b from-raised/80 to-raised/30 p-5 md:p-8"
      >
        <div key={s.slug} className="grid grid-cols-1 gap-7 md:grid-cols-2">
          <div className="animate-fade-up flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">{s.tierLabel ?? s.tier}</p>
            <h3 className="mt-3 text-2xl font-semibold md:text-[1.75rem]">{s.title}</h3>
            <p className="mt-3 border-l-2 border-accent/50 pl-3 text-sm italic text-muted">&ldquo;{s.problem}&rdquo;</p>
            <p className="mt-4 text-[15px] leading-relaxed">{s.blurb}</p>
            <ul className="mt-5 grid gap-2 text-sm text-muted">
              {s.items.slice(0, 5).map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
              {s.items.length > 5 && <li className="pl-3.5 text-xs">and {s.items.length - 5} more</li>}
            </ul>
            <Link
              href={s.href}
              className="group/l mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-brand-ink hover:text-ink"
            >
              Explore {s.title.toLowerCase()}
              <Arrow className="transition-transform group-hover/l:translate-x-1" />
            </Link>
          </div>
          <ServicePreview kind={s.icon} />
        </div>
      </div>
    </div>
  );
}
