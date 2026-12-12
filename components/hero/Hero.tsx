import Button from "@/components/Button";
import SplitHeading from "@/components/motion/SplitHeading";
import HeroVisual from "./HeroVisual";
import { brand } from "@/lib/brand";
import { stack } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Layered atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-aurora absolute inset-0" />
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-brand/20 blur-[120px] motion-safe:animate-[float-y_14s_ease-in-out_infinite]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-surface" />
      </div>

      <div className="relative mx-auto grid grid-cols-1 max-w-page items-center gap-6 px-5 pb-16 pt-32 md:px-8 md:pt-40 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:pb-24 lg:pt-28">
        <div className="relative z-10">
          <p
            data-reveal
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] py-1 pl-1 pr-3.5 text-[13px] text-muted backdrop-blur"
          >
            <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-ink">
              {brand.fullName}
            </span>
            <span className="hidden sm:inline">Websites · Software · AI</span>
          </p>

          <SplitHeading
            as="h1"
            text="Software and AI that take manual work off your business."
            highlight={["manual", "work"]}
            delay={0.1}
            className="mt-7 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[4.6rem] xl:text-[5.1rem]"
          />

          <p data-reveal className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            We build websites, business systems, automation and AI assistants for small and mid-sized businesses that
            still run on spreadsheets, phone calls and chat messages.
          </p>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
            <Button href={brand.bookingUrl} magnetic arrow>
              Book a free assessment
            </Button>
            <Button href="/our-work" variant="quiet">
              Explore our work
            </Button>
          </div>

          <ul data-reveal className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["Fixed scope, written down", "Working demos, not slides", "Support after launch"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="text-accent">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative -mx-2 sm:mx-0">
          <HeroVisual />
        </div>
      </div>

      {/* Technology strip */}
      <div className="relative border-y border-line bg-sunken/60">
        <div className="mx-auto flex max-w-page items-center gap-6 px-5 py-5 md:px-8">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Built with</p>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className="flex w-max gap-10 animate-marquee" aria-label="Technology we work with">
              {[...stack, ...stack].map((t, i) => (
                <li key={i} aria-hidden={i >= stack.length} className="whitespace-nowrap text-[15px] font-medium text-ink/70">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
