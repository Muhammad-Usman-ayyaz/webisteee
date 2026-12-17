"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { demos } from "@/lib/content";
import { BrowserFrame, LaptopFrame, PhoneFrame } from "../demos/DemoShell";
import { ChatMockup, DashboardMockup, SiteMockup } from "../Mockups";
import { Badge } from "../Page";
import { Arrow } from "../Button";

gsap.registerPlugin(ScrollTrigger);

const visuals: Record<string, React.ReactNode> = {
  "ai-assistant": (
    <div className="relative mx-auto flex max-w-[520px] items-end justify-center gap-5">
      <PhoneFrame className="w-[250px] shrink-0">
        <ChatMockup />
      </PhoneFrame>
      <div className="glass hidden w-56 rounded-lg p-4 text-[12px] sm:block">
        <p className="text-[11px] text-muted">Answers from</p>
        <ul className="mt-2 space-y-1.5">
          {["Opening hours", "Price list", "Booking calendar", "Insurance FAQ"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-muted">Unsure? Hands over to reception.</p>
      </div>
    </div>
  ),
  "crm-inventory": (
    <LaptopFrame className="mx-auto w-full max-w-[640px]">
      <DashboardMockup />
    </LaptopFrame>
  ),
  "workshop-website": (
    <div className="relative mx-auto max-w-[620px] pb-8 pr-8 sm:pb-10 sm:pr-14">
      <BrowserFrame url="ridgeway-motors.example">
        <SiteMockup />
      </BrowserFrame>
      <PhoneFrame className="absolute -bottom-2 right-0 hidden w-[150px] sm:block">
        <div className="space-y-2 p-3 pt-9 text-[10px]" aria-hidden="true">
          <div className="text-[13px] font-semibold leading-tight">Honest repairs. Booked in a minute.</div>
          <div className="rounded-full bg-brand py-1.5 text-center font-semibold text-on-brand">Book a service</div>
          {["Full service", "Brake check", "Tyres"].map((s) => (
            <div key={s} className="rounded bg-white/[0.06] px-2 py-1.5">{s}</div>
          ))}
        </div>
      </PhoneFrame>
    </div>
  ),
};

/**
 * Concept-work showcase. On large screens the section pins and the projects travel horizontally
 * as you scroll; on smaller screens (or with reduced motion) they stack vertically.
 */
export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      // Each panel's device lifts gently as it travels through the viewport.
      track.querySelectorAll<HTMLElement>("[data-panel-visual]").forEach((v) => {
        gsap.fromTo(
          v,
          { y: 40, rotate: -1.5, scale: 0.95 },
          {
            y: -10,
            rotate: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: v, containerAnimation: tween, start: "left right", end: "center center", scrub: true },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  // The outer div is owned by React. GSAP wraps the pinned <section> in a pin-spacer inside it,
  // so React can still remove everything cleanly when you navigate away from the page.
  return (
    <div>
    <section ref={sectionRef} className="relative overflow-hidden border-y border-line bg-gradient-to-b from-sunken to-surface lg:h-screen">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand/15 blur-[120px]" />
      </div>
      <div className="relative flex h-full flex-col justify-center py-20 lg:py-0">
        <div className="mx-auto flex w-full max-w-page flex-wrap items-end justify-between gap-6 px-5 md:px-8 lg:pt-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
              <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-transparent to-current" />
              Concept work
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.1] md:text-[2.75rem]">See what we can build</h2>
            <p className="mt-4 text-lg text-muted">
              Three concept demos, built with sample data. They show the kind of work we do and are not real client projects.
            </p>
          </div>
          <Link href="/our-work" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:text-ink">
            Try them on Our Work <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 lg:mt-8">
          <div ref={trackRef} className="flex flex-col gap-16 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-0 lg:px-0 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))]">
            {demos.map((d, i) => (
              <article
                key={d.slug}
                data-reveal
                className="grid grid-cols-1 items-center gap-8 lg:w-[min(1100px,82vw)] lg:shrink-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:pr-[6vw]"
              >
                <div className="order-2 lg:order-1">
                  <p className="font-mono text-sm text-muted">0{i + 1} / 0{demos.length}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge tone="concept">Concept demo</Badge>
                    <Badge tone="live">{d.status}</Badge>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold md:text-3xl">{d.title}</h3>
                  <p className="mt-1 text-sm text-muted">Sample business: {d.sample}</p>
                  <dl className="mt-5 space-y-3 text-[15px]">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Problem</dt>
                      <dd className="mt-1">{d.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">What it does</dt>
                      <dd className="mt-1">{d.solution}</dd>
                    </div>
                  </dl>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">
                    {d.stack.map((t) => (
                      <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</li>
                    ))}
                  </ul>
                  <Link
                    href={d.href}
                    className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-ink"
                  >
                    Try the demo <Arrow className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <div data-panel-visual className="order-1 lg:order-2">
                  {visuals[d.slug]}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 hidden w-full max-w-page px-8 lg:block" aria-hidden="true">
          <div className="h-px w-full bg-white/10">
            <div ref={barRef} className="h-px origin-left scale-x-0 bg-gradient-to-r from-brand to-accent" />
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
