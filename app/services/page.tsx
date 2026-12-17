import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";
import ServiceIcon from "@/components/services/ServiceIcon";
import ServicePreview from "@/components/services/ServicePreview";
import { brand } from "@/lib/brand";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, AI solutions, custom business software, business automation, e-commerce and digital transformation.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we build, and the problem each one solves."
        highlight={["problem"]}
        lead="Pick the area that matches your problem. Not sure which? Tell us what is slowing you down and we will suggest a starting point."
      >
        <Button href={brand.bookingUrl} magnetic arrow>
          Book a free assessment
        </Button>
      </PageHero>

      {/* Quick jump */}
      <nav aria-label="Services on this page" className="sticky top-[68px] z-30 border-b border-line bg-surface/80 backdrop-blur-xl">
        <ul className="no-scrollbar mx-auto flex max-w-page gap-1 overflow-x-auto px-5 py-2.5 md:px-8">
          {services.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="group flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-white/[0.05] hover:text-ink"
              >
                <ServiceIcon kind={s.icon} className="h-4 w-4" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section>
        <div className="space-y-24 md:space-y-32">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="relative scroll-mt-40">
              {/* Older links pointed at these anchors; keep them working. */}
              {s.aliases?.map((a) => <span key={a} id={a} className="absolute -top-40" aria-hidden="true" />)}
              <div className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div data-reveal>
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-lg border border-brand/40 bg-brand/10 text-accent">
                      <ServiceIcon kind={s.icon} />
                    </span>
                    <span className="font-mono text-sm text-muted">0{i + 1}</span>
                    <span className="ml-auto">
                      <Badge>{s.tier === "Custom" ? "Scoped case by case" : (s.tierLabel ?? s.tier)}</Badge>
                    </span>
                  </div>
                  <h2 className="mt-6 text-3xl font-semibold md:text-4xl">{s.title}</h2>
                  <p className="mt-4 text-lg text-muted">{s.blurb}</p>
                  <div className="mt-6 space-y-2 border-l-2 border-accent/50 pl-4 text-[15px] italic text-muted">
                    <p>&ldquo;{s.problem}&rdquo;</p>
                    {s.problemAlt && <p>&ldquo;{s.problemAlt}&rdquo;</p>}
                  </div>
                  <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="mt-1 shrink-0 text-accent">
                          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  {s.slug === "ai-assistants" && (
                    <Link href="/ai-solutions" className="mt-7 inline-flex text-sm font-semibold text-brand-ink hover:text-ink">
                      More about AI solutions, and a live demo
                    </Link>
                  )}
                </div>
                <div data-reveal className="relative">
                  <div aria-hidden="true" className="absolute inset-0 rounded-[2rem] md:-inset-6 bg-[radial-gradient(closest-side,rgba(197,240,44,0.18),transparent)]" />
                  <div className="relative">
                    <ServicePreview kind={s.icon} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-24 max-w-2xl rounded-xl border border-line bg-raised/40 p-6 text-sm text-muted">
          Prices depend on scope. We estimate build time, complexity, hosting and any third-party costs, then send a
          written proposal. Larger systems such as full ERP or hospital software are only taken on after a detailed
          assessment, and some may not be a fit for us.
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
