"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/** Six-step process. The line fills with scroll and each step lights up as the line reaches it. */
export default function ProcessTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      steps.forEach((s) => (s.dataset.on = "false"));
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: 0.5 } },
      );
      steps.forEach((s) =>
        ScrollTrigger.create({
          trigger: s,
          start: "top 65%",
          onEnter: () => (s.dataset.on = "true"),
          onLeaveBack: () => (s.dataset.on = "false"),
        }),
      );
      return () => steps.forEach((s) => (s.dataset.on = "true"));
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute bottom-8 left-[23px] top-8 w-px bg-line-strong md:left-[27px]">
        <div ref={fillRef} className="h-full w-full origin-top bg-gradient-to-b from-brand via-accent to-accent" />
      </div>
      <ol ref={listRef} className="relative space-y-3">
      {processSteps.map((p, i) => (
        <li
          key={p.step}
          data-step
          data-on="true"
          className="group relative grid grid-cols-[48px_1fr] gap-4 rounded-xl p-0 md:grid-cols-[56px_1fr] md:gap-6"
        >
          <span
            className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-surface font-mono text-sm text-muted transition-all duration-500 group-data-[on=true]:border-accent/60 group-data-[on=true]:text-accent group-data-[on=true]:shadow-[0_0_0_6px_rgba(197,240,44,0.08),0_0_30px_-4px_rgba(197,240,44,0.6)] md:h-14 md:w-14"
          >
            0{i + 1}
          </span>
          <div className="rounded-xl border border-line bg-raised/40 p-5 opacity-60 transition-all duration-500 group-data-[on=true]:border-line-strong group-data-[on=true]:bg-raised/70 group-data-[on=true]:opacity-100 md:p-6">
            <h3 className="text-lg font-semibold md:text-xl">{p.step}</h3>
            <p className="mt-1.5 text-[15px] text-muted">{p.text}</p>
          </div>
        </li>
      ))}
      </ol>
    </div>
  );
}
