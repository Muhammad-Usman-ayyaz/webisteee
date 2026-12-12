import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import { Badge, Card, CtaBand, PageHero, Section } from "@/components/Page";
import ChatDemo from "@/components/demos/ChatDemo";
import DashboardDemo from "@/components/demos/DashboardDemo";
import WorkshopDemo from "@/components/demos/WorkshopDemo";
import { brand } from "@/lib/brand";
import { industries } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  return ind ? { title: ind.name, description: ind.summary } : {};
}

const demoFor: Record<string, React.ReactNode> = {
  "auto-repair-dealerships": <WorkshopDemo />,
  "medical-clinics": (
    <div className="mx-auto max-w-xl">
      <ChatDemo compact />
    </div>
  ),
  "wholesale-retail": <DashboardDemo />,
};

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <>
      <PageHero eyebrow="Industries" title={ind.name} lead={ind.summary}>
        <Button href={brand.bookingUrl} magnetic arrow>
          Book a free assessment
        </Button>
        <Button href="#demo" variant="quiet">
          Try the demo
        </Button>
      </PageHero>

      <Section eyebrow="The problem" title="Common problems">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ind.problems.map((p, i) => (
            <li key={p}>
              <Card className="h-full">
                <span className="font-mono text-sm text-amber-200">0{i + 1}</span>
                <p className="mt-3 text-[15px]">{p}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light" eyebrow="The fix" title="How we help">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ul className="space-y-3">
            {ind.solutions.map((s) => (
              <li key={s} data-reveal className="flex gap-3 rounded-xl border border-line bg-raised p-5 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.2)]">
                <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" className="mt-0.5 shrink-0 text-brand-ink">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {s}
              </li>
            ))}
          </ul>
          <div data-reveal>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Typical features</h3>
            <ul className="flex flex-wrap gap-2">
              {ind.features.map((f) => (
                <li key={f} className="rounded-full border border-line bg-raised px-3.5 py-1.5 text-sm">
                  {f}
                </li>
              ))}
            </ul>
            {"note" in ind && ind.note && (
              <p className="mt-6 rounded-lg border border-line bg-sunken p-4 text-sm text-muted">{ind.note}</p>
            )}
          </div>
        </div>
      </Section>

      <Section id="demo" eyebrow="Concept demo" title={ind.demo.replace(" (concept demo)", "")}>
        <div className="mb-6 flex flex-wrap items-center gap-2" data-reveal>
          <Badge tone="concept">Concept demo, sample data</Badge>
          <span className="text-sm text-muted">Fictional business. Try it: everything below works.</span>
        </div>
        <div data-reveal>{demoFor[ind.slug]}</div>
      </Section>

      <CtaBand title={`Want this for your ${ind.name.toLowerCase()} business?`} />
    </>
  );
}
