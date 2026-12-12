import type { Metadata } from "next";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";
import { ChatMockup, DashboardMockup, SiteMockup } from "@/components/Mockups";
import { demos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Concept demos built with sample data to show what we can build for your business.",
};

const mockups = [<ChatMockup key="c" />, <DashboardMockup key="d" />, <SiteMockup key="s" />];

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Concept demos, clearly labelled."
        lead="We have no client case studies to show yet, and we will not invent any. Here are concept demos built with sample data to show what we build."
      />

      <Section title="How we label our work">
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            ["Client work", "Real projects for real clients, shown with permission. None listed yet."],
            ["Internal projects", "Tools we build and use ourselves. None listed yet."],
            ["Concept demos", "Built with sample data to show the idea. Everything below is in this group."],
          ].map(([t, d]) => (
            <li key={t} className="rounded-lg border border-line bg-raised p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-y border-line bg-raised">
        <Section title="Concept demos">
          <div className="space-y-14">
            {demos.map((d, i) => (
              <article key={d.slug} className="grid items-center gap-8 lg:grid-cols-2">
                <div>{mockups[i]}</div>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge>Concept demo</Badge>
                    <Badge>{d.status}</Badge>
                  </div>
                  <h2 className="text-3xl font-bold">{d.title}</h2>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-muted">The problem</h3>
                    <p className="mt-1">{d.problem}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-muted">What we build</h3>
                    <p className="mt-1">{d.solution}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
      </section>
      <CtaBand />
    </>
  );
}
