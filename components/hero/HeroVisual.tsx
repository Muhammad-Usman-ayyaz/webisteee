"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** 3D scene plus floating interface previews, each layer drifting at its own depth with the pointer. */
export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));
    let raf = 0;
    const cur = { x: 0, y: 0 };
    const tgt = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      tgt.x = e.clientX / window.innerWidth - 0.5;
      tgt.y = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cur.x += (tgt.x - cur.x) * 0.08;
      cur.y += (tgt.y - cur.y) * 0.08;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.translate = `${cur.x * d}px ${cur.y * d}px`;
      });
      raf = Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[620px]" aria-hidden="true">
      <div data-depth="-14" className="absolute inset-0">
        <HeroScene className="h-full w-full" />
      </div>

      {/* Chat preview */}
      <div data-depth="34" className="absolute left-0 top-[9%] w-[54%] max-w-[260px] sm:left-[-2%]">
        <div className="glass animate-float rounded-lg p-3.5 text-[12px] [animation-delay:-2s]">
          <div className="mb-2.5 flex items-center gap-2 text-[11px] text-muted">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-brand to-accent text-[9px] font-bold text-on-brand">AI</span>
            Clinic assistant
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <p className="rounded-md rounded-tl-sm bg-white/[0.06] px-2.5 py-2 leading-snug">Can I book a check-up on Thursday?</p>
          <p className="ml-6 mt-2 rounded-md rounded-tr-sm bg-brand px-2.5 py-2 leading-snug text-on-brand">
            Thursday has 10:30 and 15:00 free. Which suits you?
          </p>
          <div className="mt-2 flex gap-1 pl-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="typing-dot h-1 w-1 rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>

      {/* Low-stock alert */}
      <div data-depth="48" className="absolute right-0 top-[44%] w-[48%] max-w-[240px] sm:right-[-3%] sm:top-[38%] sm:w-[50%]">
        <div className="glass animate-float rounded-lg p-3.5 text-[12px] [animation-delay:-4.5s]">
          <div className="flex items-center justify-between text-[11px] text-muted">
            <span>Inventory</span>
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-1.5 py-px text-[10px] font-semibold text-amber-200">
              ▲ Low stock
            </span>
          </div>
          <p className="mt-2 font-medium">Engine oil 5W-30</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[14%] rounded-full bg-amber-300" />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">3 left · reorder level 20</p>
        </div>
      </div>

      {/* Mini sales chart */}
      <div data-depth="24" className="absolute bottom-[4%] left-0 w-[48%] max-w-[280px] sm:bottom-[6%] sm:left-[8%] sm:w-[58%]">
        <div className="glass animate-float rounded-lg p-3.5 text-[12px] [animation-delay:-1s]">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-muted">Orders this week</span>
            <span className="text-[10px] text-muted">Sample data</span>
          </div>
          <div className="mt-3 flex h-14 items-end gap-1.5">
            {[38, 52, 44, 68, 57, 82, 74].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[3px] bg-gradient-to-t from-brand/50 to-accent"
                style={{ height: `${h}%`, opacity: 0.55 + i * 0.065 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
