import type { Metadata } from "next";
import Button from "@/components/Button";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";
import ChatDemo from "@/components/demos/ChatDemo";
import DashboardDemo from "@/components/demos/DashboardDemo";
import WorkshopDemo from "@/components/demos/WorkshopDemo";
import { demos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Interactive concept demos built with sample data to show what we can build for your business.",
};

const demoFor: Record<string, React.ReactNode> = {
  "ai-assistant": <ChatDemo />,
  "crm-inventory": <DashboardDemo />,
  "workshop-website": <WorkshopDemo />,
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Concept demos, clearly labelled."
        highlight={["clearly", "labelled."]}
        lead="We have no client case studies to show yet, and we will not invent any. Here are concept demos built with sample data to show what we build. Each one works: click around."
      />

      <Section eyebrow="Labels" title="How we label our work">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["Client work", "Real projects for real clients, shown with permission.", "None listed yet", false],
            ["Internal projects", "Tools we build and use ourselves.", "None listed yet", false],
            ["Concept demos", "Built with sample data to show the idea.", "Everything below", true],
          ].map(([t, d, n, on]) => (
            <li
              key={t as string}
              data-reveal
              className={`rounded-xl border p-6 ${on ? "border-amber-300/30 bg-amber-300/[0.04]" : "border-line bg-raised/40"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold">{t}</h3>
                <span className={`text-xs ${on ? "text-amber-200" : "text-muted"}`}>{n}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      {demos.map((d, i) => (
        <section
          key={d.slug}
          id={d.slug}
          className={`relative scroll-mt-20 border-t border-line ${i % 2 === 0 ? "bg-gradient-to-b from-raised/40 to-surface" : ""}`}
        >
          <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
              <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-sm text-muted">0{i + 1} / 0{demos.length}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge tone="concept">Concept demo</Badge>
                  <Badge tone="live">{d.status}</Badge>
                </div>
                <h2 className="mt-5 text-3xl font-semibold md:text-4xl">{d.title}</h2>
                <p className="mt-2 text-sm text-muted">Sample business: {d.sample}</p>
                <dl className="mt-7 space-y-5">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">The problem</dt>
                    <dd className="mt-1.5 text-[15px]">{d.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">What we build</dt>
                    <dd className="mt-1.5 text-[15px]">{d.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">This demo is built with</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {d.stack.map((t) => (
                        <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
                {d.href.startsWith("/demos/") && (
                  <div className="mt-8">
                    <Button href={d.href} size="md" arrow>
                      Try the demo
                    </Button>
                  </div>
                )}
              </div>
              <div data-reveal className={d.slug === "ai-assistant" ? "mx-auto w-full max-w-xl" : ""}>
                {demoFor[d.slug]}
              </div>
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
