import type { Metadata } from "next";
import Link from "next/link";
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
        lead="We start with three industries where the problems are clear. More will be added as we learn from real projects."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="rounded-lg border border-line bg-raised p-7 transition-colors hover:border-brand"
            >
              <h2 className="text-2xl font-semibold">{ind.name}</h2>
              <p className="mt-3 text-muted">{ind.summary}</p>
              <span className="mt-5 inline-block font-semibold text-brand">See how we help</span>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand title="Don't see your industry? Tell us about your business." />
    </>
  );
}
