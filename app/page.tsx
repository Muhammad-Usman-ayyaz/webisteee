import Link from "next/link";
import Hero from "@/components/hero/Hero";
import { Arrow } from "@/components/Button";
import { Card, CtaBand, Section } from "@/components/Page";
import ServicesExplorer from "@/components/services/ServicesExplorer";
import ProjectShowcase from "@/components/work/ProjectShowcase";
import DemoSwitcher from "@/components/demos/DemoSwitcher";
import ProcessTimeline from "@/components/ProcessTimeline";
import SplitHeading from "@/components/motion/SplitHeading";
import { industries, stack } from "@/lib/content";

const industryArt = ["M4 16h4l2-5h6l2 5h4M7 16a2 2 0 1 0 4 0M15 16a2 2 0 1 0 4 0", "M12 4v16M4 12h16", "M4 9l8-5 8 5v10H4zM9 19v-6h6v6"];

export default function Home() {
  return (
    <>
      <Hero />

      <Section
        eyebrow="Services"
        title="Three things we focus on"
        lead="Websites, AI assistants and business systems (CRM, stock, booking). Everything else below is also available."
      >
        <ServicesExplorer />
        <p data-reveal className="mt-10 max-w-2xl text-sm text-muted">
          Every project is scoped before it is priced, and we tell you plainly if something is not a good fit.{" "}
          <Link href="/services" className="font-semibold text-brand-ink hover:text-ink">
            All services
          </Link>
        </p>
      </Section>

      <ProjectShowcase />

      <Section
        tone="light"
        eyebrow="Try it yourself"
        title="Working demos, not just slides."
        highlight={["Working"]}
        lead="Click around. These run in your browser with fictional businesses and sample data, so you can see how the tools behave before you decide."
        className="overflow-hidden"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(197,240,44,0.10),transparent)]" />
        <div data-reveal className="relative">
          <DemoSwitcher />
        </div>
      </Section>

      <Section
        eyebrow="Industries"
        title="Industries we start with"
        lead="Each industry page explains the common problems and the tools that help."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {industries.map((ind, i) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group block h-full">
              <Card className="flex h-full flex-col">
                <span className="grid h-11 w-11 place-items-center rounded-md border border-line bg-white/[0.03] text-accent transition-colors group-hover:border-accent/40">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={industryArt[i]} />
                  </svg>
                </span>
                <h3 className="mt-6 text-xl font-semibold">{ind.name}</h3>
                <p className="mt-2 flex-1 text-[15px] text-muted">{ind.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
                  See how we help <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <section className="relative border-y border-line bg-gradient-to-b from-raised/50 to-surface">
        <div className="mx-auto grid grid-cols-1 max-w-page gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p data-reveal className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
              <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-transparent to-current" />
              Process
            </p>
            <SplitHeading text="How a project works" className="mt-5 text-3xl font-semibold leading-[1.1] md:text-[2.75rem]" />
            <p data-reveal className="mt-5 max-w-md text-lg text-muted">
              Clear steps, and nothing gets built before you approve the scope.
            </p>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      <Section tone="light" eyebrow="Why Kova Lab" title="Why work with us">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["Fixed scope, written down", "You see what is included, what is not, and the price, before any work starts.", "M5 4h10l4 4v12H5zM9 12h6M9 16h4"],
            ["A working demo, not just slides", "Look at concept demos of similar tools before you decide.", "M4 5h16v11H4zM9 20h6M12 16v4"],
            ["Support after launch", "Monthly plans cover updates, backups, fixes and small changes.", "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"],
          ].map(([t, d, icon]) => (
            <div key={t} data-reveal className="rounded-xl border border-line bg-raised p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.12)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(197,240,44,0.25)]">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-brand/10 text-brand-ink">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <h3 className="mt-6 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] text-muted">{d}</p>
            </div>
          ))}
        </div>
        <div data-reveal className="mt-12 rounded-xl border border-line bg-sunken p-6 md:p-8">
          <p className="text-sm font-semibold">Technology we work with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stack.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line bg-raised px-3.5 py-1.5 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-ink/40 hover:text-ink"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
