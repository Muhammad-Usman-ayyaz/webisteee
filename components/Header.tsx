"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { Arrow, buttonStyles } from "./Button";
import Magnetic from "./motion/Magnetic";
import { brand, nav } from "@/lib/brand";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({ left: 0, width: 0, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Translucent bar once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sliding indicator: follows the hovered link, otherwise rests on the active page.
  const target = hovered ?? nav.find((n) => isActive(pathname, n.href))?.href ?? null;
  const measure = useCallback(() => {
    const el = target ? navRef.current?.querySelector<HTMLElement>(`[data-href="${target}"]`) : null;
    if (!el) return setPill((p) => ({ ...p, visible: false }));
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  }, [target]);
  useIsoLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: lock scroll, close on Escape, move focus into the panel.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid ? "border-b border-line bg-surface/75 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-page items-center justify-between gap-6 px-5 md:px-8">
          <Logo />

          <nav ref={navRef} aria-label="Main" className="relative hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full border border-line bg-white/[0.06] transition-all duration-300 ease-out"
              style={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
            />
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-href={item.href}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(item.href)}
                  onFocus={() => setHovered(item.href)}
                  onBlur={() => setHovered(null)}
                  className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-0 -bottom-[13px] mx-auto h-px w-6 bg-gradient-to-r from-transparent via-accent to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <span className="hidden sm:inline-flex">
              <Magnetic strength={0.2}>
                <Link href={brand.bookingUrl} className={`${buttonStyles.base} ${buttonStyles.primary} px-4 py-2 text-[14px]`}>
                  <span className="relative">Book a free assessment</span>
                </Link>
              </Magnetic>
            </span>
            <button
              ref={toggleRef}
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-white/[0.04] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-[18px] rounded bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-[18px] rounded bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-surface/95 backdrop-blur-2xl transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div aria-hidden="true" className="bg-aurora pointer-events-none absolute inset-0 opacity-60" />
        <nav aria-label="Mobile" className="relative flex min-h-full flex-col px-5 pb-10 pt-6">
          <ul className="space-y-1">
            {[{ href: "/", label: "Home" }, ...nav].map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
              return (
                <li
                  key={item.href}
                  className={`transition-all duration-500 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                  style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                >
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between border-b border-line py-4 text-2xl font-semibold tracking-tight"
                  >
                    <span className={active ? "text-gradient" : ""}>{item.label}</span>
                    <Arrow className={active ? "text-accent" : "text-muted"} />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div
            className={`mt-auto space-y-3 pt-10 transition-all delay-300 duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
          >
            <Link href={brand.bookingUrl} className={`${buttonStyles.base} ${buttonStyles.primary} ${buttonStyles.lg} w-full`}>
              <span className="relative">Book a free assessment</span>
            </Link>
            <Link href="/request-a-quote" className={`${buttonStyles.base} ${buttonStyles.quiet} ${buttonStyles.lg} w-full`}>
              Request a quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
