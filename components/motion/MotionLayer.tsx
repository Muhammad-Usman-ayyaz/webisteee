"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One coordinated animation layer for the whole site. Server components opt in with attributes:
 *   data-reveal            fade + rise when scrolled into view (elements entering together are staggered)
 *   data-split             a <SplitHeading>: words rise out of a mask, staggered
 *   data-parallax="0.15"   gentle scroll-linked drift (desktop only)
 * Everything is skipped when the visitor prefers reduced motion; CSS then shows content as-is.
 */
export default function MotionLayer() {
  const pathname = usePathname();

  // Scroll animations: rebuilt for each page.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const splits = gsap.utils.toArray<HTMLElement>("[data-split]");
      splits.forEach((el) => {
        const words = el.querySelectorAll(".split-word > span");
        gsap.to(words, {
          yPercent: 0,
          y: 0,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.06,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });

      // A failsafe: anything still hidden after load (e.g. odd scroll positions) becomes visible.
      const failsafe = window.setTimeout(() => {
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          if (getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().top < window.innerHeight) {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.6 });
          }
        });
      }, 2500);

      const parallax = gsap.utils.toArray<HTMLElement>("[data-parallax]");
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      if (desktop) {
        parallax.forEach((el) => {
          const speed = Number(el.dataset.parallax ?? 0.15);
          gsap.to(el, {
            yPercent: -speed * 100,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });
      }

      return () => window.clearTimeout(failsafe);
    });

    // Fonts and lazy content shift layout after load; keep trigger positions accurate.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [pathname]);

  // Pointer spotlight on .spotlight cards (fine pointers only, delegated, one listener).
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight");
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
