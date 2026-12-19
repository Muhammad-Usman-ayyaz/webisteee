import Button from "./Button";
import SplitHeading from "./motion/SplitHeading";
import { brand } from "@/lib/brand";

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink ${className}`}>
      <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-transparent to-current" />
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  highlight,
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  highlight?: string[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="bg-aurora pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className={`relative mx-auto max-w-page px-5 pb-20 pt-36 md:px-8 md:pb-28 md:pt-44 ${
          aside ? "grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]" : ""
        }`}
      >
        <div>
          {eyebrow && (
            <div data-reveal>
              <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
            </div>
          )}
          <SplitHeading
            as="h1"
            text={title}
            highlight={highlight}
            className="max-w-4xl text-[2.6rem] font-semibold leading-[1.04] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          />
          {lead && (
            <p data-reveal className="mt-7 max-w-2xl text-lg text-muted md:text-xl md:leading-relaxed">
              {lead}
            </p>
          )}
          {children && (
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              {children}
            </div>
          )}
        </div>
        {aside && <div data-reveal>{aside}</div>}
      </div>
    </section>
  );
}

type Tone = "default" | "light" | "raised";

export function Section({
  title,
  lead,
  eyebrow,
  children,
  id,
  tone = "default",
  highlight,
  className = "",
}: {
  title?: string;
  lead?: string;
  eyebrow?: string;
  children: React.ReactNode;
  id?: string;
  tone?: Tone;
  highlight?: string[];
  className?: string;
}) {
  // Both "light" and "raised" are bands that follow the site theme: a slightly different surface
  // in dark mode and in light mode. (They used to force a white band, which broke dark mode.)
  const toneClass = tone === "light" || tone === "raised" ? "border-y border-line bg-gradient-to-b from-raised/70 to-surface" : "";
  return (
    <section id={id} className={`relative scroll-mt-24 ${toneClass} ${className}`}>
      <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
        {(title || eyebrow) && (
          <header className="max-w-3xl">
            {eyebrow && (
              <div data-reveal>
                <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
              </div>
            )}
            {title && (
              <SplitHeading
                text={title}
                highlight={highlight}
                className="text-3xl font-semibold leading-[1.1] md:text-[2.75rem]"
              />
            )}
            {lead && (
              <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">
                {lead}
              </p>
            )}
          </header>
        )}
        <div className={title || eyebrow ? "mt-12 md:mt-16" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function Badge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "concept" | "live" }) {
  const styles = {
    default: "border-line-strong text-muted",
    concept: "badge-concept border-amber-300/30 bg-amber-300/[0.07] text-amber-200",
    live: "border-accent/30 bg-accent/[0.07] text-accent",
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${styles}`}>
      {tone === "concept" && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" />}
      {tone === "live" && <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      data-reveal
      className={`spotlight rounded-xl border border-line bg-raised/50 p-6 transition-colors duration-300 hover:border-line-strong md:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

export function CtaBand({ title = "Tell us what is slowing your business down." }: { title?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-full h-[36rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(197,240,44,0.45),transparent)]" />
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_100%,#000,transparent)]" />
      </div>
      <div className="relative mx-auto max-w-page px-5 py-24 text-center md:px-8 md:py-32">
        <SplitHeading text={title} className="mx-auto max-w-3xl text-3xl font-semibold leading-[1.1] md:text-5xl" />
        <p data-reveal className="mx-auto mt-5 max-w-xl text-muted">
          A free 20-minute call. We will tell you honestly whether we can help and what a good first step looks like.
        </p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={brand.bookingUrl} magnetic arrow>
            Book a free assessment
          </Button>
          <Button href="/request-a-quote" variant="quiet">
            Request a quote
          </Button>
        </div>
      </div>
    </section>
  );
}
