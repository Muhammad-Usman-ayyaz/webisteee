import Link from "next/link";
import Button from "@/components/Button";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";
import { ChatMockup, DashboardMockup, SiteMockup } from "@/components/Mockups";
import { brand } from "@/lib/brand";
import { demos, industries, process, services, stack } from "@/lib/content";

const mockups = [<ChatMockup key="c" />, <DashboardMockup key="d" />, <SiteMockup key="s" />];

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow={brand.fullName}
        title="Software and AI that take manual work off your business."
        lead="We build websites, business systems, automation and AI assistants for small and mid-sized businesses that still run on spreadsheets, phone calls and chat messages."
      >
        <Button href="/contact">Book a free assessment</Button>
        <Button href="/our-work" variant="quiet">
          See our concept demos
        </Button>
      </PageHero>

      <Section
        title="Problems we fix"
        lead="Start with the problem. The tool comes second."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} className="rounded-lg border border-line bg-raised p-6">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-muted">&ldquo;{s.problem}&rdquo;</p>
              <p className="mt-3 text-sm">{s.blurb}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Every project is scoped before it is priced, and we tell you plainly if something is not a good fit.
        </p>
        <div className="mt-4">
          <Link href="/services" className="font-semibold text-brand hover:underline">
            All services
          </Link>
        </div>
      </Section>

      <section className="border-y border-line bg-raised">
        <Section
          title="See what we can build"
          lead="Three concept demos, built with sample data. They show the kind of work we do and are not real client projects."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {demos.map((d, i) => (
              <article key={d.slug} className="space-y-4">
                {mockups[i]}
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>Concept demo</Badge>
                  <Badge>{d.status}</Badge>
                </div>
                <h3 className="text-xl font-semibold">{d.title}</h3>
                <p className="text-sm text-muted">{d.problem}</p>
              </article>
            ))}
          </div>
        </Section>
      </section>

      <Section
        title="Industries we start with"
        lead="Each industry page explains the common problems and the tools that help."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="rounded-lg border border-line bg-raised p-6 transition-colors hover:border-brand"
            >
              <h3 className="text-xl font-semibold">{ind.name}</h3>
              <p className="mt-3 text-sm text-muted">{ind.summary}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand">Read more</span>
            </Link>
          ))}
        </div>
      </Section>

      <section className="border-y border-line bg-raised">
        <Section title="How a project works" lead="Clear steps, and nothing gets built before you approve the scope.">
          <ol className="grid gap-5 md:grid-cols-5">
            {process.map((p, i) => (
              <li key={p.step} className="rounded-lg border border-line bg-surface p-5">
                <div className="font-display text-3xl font-bold text-brand">{i + 1}</div>
                <h3 className="mt-2 text-lg font-semibold">{p.step}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </Section>
      </section>

      <Section title="Why work with us">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Fixed scope, written down", "You see what is included, what is not, and the price, before any work starts."],
            ["A working demo, not just slides", "Look at concept demos of similar tools before you decide."],
            ["Support after launch", "Monthly plans cover updates, backups, fixes and small changes."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-line bg-raised p-6">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Technology we work with:</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stack.map((t) => (
            <li key={t} className="rounded-sm border border-line px-3 py-1 text-sm text-muted">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
