import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Button";
import { CtaBand, PageHero, Section } from "@/components/Page";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description: "Software and AI for auto repair, clinics, wholesale and retail businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built around how your kind of business works."
        highlight={["your", "kind"]}
        lead="We start with three industries where the problems are clear. More will be added as we learn from real projects."
      />
      <Section>
        <div className="divide-y divide-line border-y border-line">
          {industries.map((ind, i) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              data-reveal
              className="group relative isolate grid grid-cols-1 gap-4 py-10 transition-colors md:grid-cols-[80px_1fr_1fr_auto] md:items-center md:gap-8 md:py-12"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-brand/10 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span className="font-mono text-sm text-muted">0{i + 1}</span>
              <h2 className="text-2xl font-semibold transition-colors group-hover:text-brand-ink md:text-3xl">{ind.name}</h2>
              <p className="text-muted">{ind.summary}</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
                See how we help
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent/10">
                  <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand title="Don't see your industry? Tell us about your business." />
    </>
  );
}
