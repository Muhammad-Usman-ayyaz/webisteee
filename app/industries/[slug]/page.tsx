import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";
import { ChatMockup, DashboardMockup, SiteMockup } from "@/components/Mockups";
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

const mockFor: Record<string, React.ReactNode> = {
  "auto-repair-dealerships": <SiteMockup />,
  "medical-clinics": <ChatMockup />,
  "wholesale-retail": <DashboardMockup />,
};

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <>
      <PageHero eyebrow="Industries" title={ind.name} lead={ind.summary}>
        <Button href="/contact">Book a free assessment</Button>
      </PageHero>

      <Section title="Common problems">
        <ul className="grid gap-4 md:grid-cols-3">
          {ind.problems.map((p) => (
            <li key={p} className="rounded-lg border border-line bg-raised p-6 text-sm">
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-y border-line bg-raised">
        <Section title="How we help">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <ul className="space-y-3">
                {ind.solutions.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden="true" className="text-brand">
                      +
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted">Typical features</h3>
                <ul className="flex flex-wrap gap-2">
                  {ind.features.map((f) => (
                    <li key={f} className="rounded-sm border border-line px-3 py-1 text-sm">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              {"note" in ind && ind.note && <p className="text-sm text-muted">{ind.note}</p>}
            </div>
            <div className="space-y-3">
              {mockFor[ind.slug]}
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Concept demo, sample data</Badge>
                <span className="text-sm text-muted">{ind.demo}</span>
              </div>
            </div>
          </div>
        </Section>
      </section>

      <CtaBand title={`Want this for your ${ind.name.toLowerCase()} business?`} />
    </>
  );
}
