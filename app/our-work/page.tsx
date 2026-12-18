import type { Metadata } from "next";
import Button from "@/components/Button";
import { Badge, CtaBand, PageHero } from "@/components/Page";
import ChatDemo from "@/components/demos/ChatDemo";
import DashboardDemo from "@/components/demos/DashboardDemo";
import WorkshopDemo from "@/components/demos/WorkshopDemo";
import WorkShot from "@/components/work/WorkShot";
import { demos } from "@/lib/content";
import { alsoBuilt, clientWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Software we have built for clients, plus interactive concept demos with sample data.",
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
        title="Software we have built."
        highlight={["built."]}
        lead="Real projects first, then interactive concept demos built with sample data. Client names are withheld, and anything with demo data says so."
      />

      <section id="selected-work" className="relative scroll-mt-20">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
          <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold md:text-4xl">Selected work</h2>
            <p className="mt-4 text-lg text-muted">Projects we built for clients.</p>
          </div>
          <div className="mt-14 space-y-24 md:space-y-32">
            {clientWork.map((w, i) => (
              <article
                key={w.slug}
                id={w.slug}
                data-reveal
                className="grid scroll-mt-28 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <WorkShot shot={w.shot} title={w.title} stack={w.stack} />
                </div>
                <div>
                  <Badge tone="default">{w.tag}</Badge>
                  <h3 className="mt-4 text-3xl font-semibold md:text-4xl">{w.title}</h3>
                  <p className="mt-3 text-lg text-muted">{w.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {w.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px]">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {w.stack.map((t) => (
                      <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>
                    ))}
                  </div>
                  {w.links.length > 0 && (
                    <div className="mt-7 flex flex-wrap gap-3">
                      {w.links.map((l, li) => (
                        <Button key={l.href} href={l.href} size="md" variant={li === 0 ? "primary" : "quiet"} arrow external>
                          {l.label}
                        </Button>
                      ))}
                    </div>
                  )}
                  {w.note && <p className="mt-4 text-sm text-muted">{w.note}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="also-built" className="relative scroll-mt-20 border-t border-line bg-gradient-to-b from-raised/40 to-surface">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-24">
          <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold md:text-4xl">Also built</h2>
            <p className="mt-4 text-lg text-muted">Smaller projects and competitions, from our own time.</p>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {alsoBuilt.map((w) => (
              <li key={w.slug} data-reveal className="flex flex-col rounded-xl border border-line bg-raised/60 p-6">
                <div>
                  <Badge tone="default">{w.tag}</Badge>
                </div>
                <h3 className="mt-4 text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{w.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {w.stack.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>
                  ))}
                </div>
                {w.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-brand-ink hover:text-ink">
                    {l.label}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="demos" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-page px-5 pt-20 md:px-8 md:pt-24">
          <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold md:text-4xl">Try our concept demos</h2>
            <p className="mt-4 text-lg text-muted">Built with sample data to show the idea. Each one works, so click around.</p>
          </div>
        </div>
      </div>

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
