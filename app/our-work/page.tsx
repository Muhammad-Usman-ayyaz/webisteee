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
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Client work", "Real projects for real clients. Names withheld.", "One, below", true],
            ["Internal projects", "Tools we build and use ourselves.", "PharmaFlow, below", true],
            ["Founder projects", "Things our founders built on their own.", "Three, below", true],
            ["Concept demos", "Built with sample data to show the idea.", "Listed after it", true],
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

      <section id="pharmaflow" className="relative scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-24">
          <div data-reveal className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge tone="default">Internal project</Badge>
                <Badge tone="live">Live demo</Badge>
              </div>
              <h2 className="mt-5 text-3xl font-semibold md:text-4xl">PharmaFlow</h2>
              <p className="mt-2 text-sm text-muted">Sales, orders and field-team software for a pharmaceutical distributor. The public demo uses invented data.</p>
              <dl className="mt-7 space-y-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">The problem</dt>
                  <dd className="mt-1.5 text-[15px]">Orders, payments, returns and field visits live in separate sheets and chats, so managers cannot see where the business stands.</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">What it does</dt>
                  <dd className="mt-1.5 text-[15px]">Three connected portals with role-based access: orders and sales, finance and payments, returns and claims, field-team visits on a map, and notifications. A built-in assistant answers questions about the user&apos;s own data, read-only.</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Built with</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {["React", "NestJS", "PostgreSQL", "Prisma", "Leaflet"].map((t) => (
                      <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="rounded-xl border border-line bg-raised/40 p-6 md:p-8">
              <h3 className="font-semibold">Try the three portals</h3>
              <p className="mt-2 text-sm text-muted">
                Each login page has a demo logins panel, so you can sign in as a salesperson, a manager, an admin or a pharmacy. The demo server sleeps when idle, so the first page can take up to a minute to load.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  ["Employee web portal", "Orders, field visits, alerts and the assistant.", "https://pharmaflow-demo-web.vercel.app"],
                  ["Management portal", "Companies, products, finance and team setup.", "https://pharmaflow-demo-management.vercel.app"],
                  ["Pharmacy portal", "What a customer pharmacy sees.", "https://pharmaflow-demo-client.vercel.app"],
                ].map(([t, d, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg border border-line p-4 transition-colors hover:border-brand/50"
                    >
                      <span className="font-semibold">{t}</span>
                      <span className="mt-1 block text-sm text-muted">{d}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="more-projects" className="relative scroll-mt-20 border-t border-line bg-gradient-to-b from-raised/40 to-surface">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-24">
          <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold md:text-4xl">More things we have built</h2>
            <p className="mt-4 text-lg text-muted">
              Real projects, from a client&apos;s shop to a machine-learning competition. Each is labelled with what it is and where it stands.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                tag: "Client work",
                title: "Point of sale for a pesticide shop",
                body: "A desktop app for a pesticide, fertilizer and seed shop: sales, stock by batch and pack size, and a credit ledger (khata) for farmers. It works without internet, keeps its own backups, and runs in English and Urdu. A Windows installer has been built. The client's name is withheld.",
                stack: ["Electron", "TypeScript", "SQLite", "React"],
              },
              {
                tag: "Founder project",
                title: "AI resume builder",
                body: "A resume builder with an ATS checker that scores a resume against a job description, suggests improvements and re-scores it. It has a resume editor, PDF export and a marketing landing page.",
                stack: ["React", "Express", "FastAPI", "Gemini", "Next.js"],
                live: "https://cvbuilder-chi-three.vercel.app/",
                href: "https://github.com/Muhammad-Usman-ayyaz/cvbuilder",
              },
              {
                tag: "Competition",
                title: "StormCost: predicting storm damage",
                body: "A machine-learning competition to predict how much property damage a storm will cause, in US dollars. Our two-person team, Zenith, finished 9th on the private leaderboard using blended models.",
                stack: ["Python", "Machine learning", "Ensembles"],
              },
              {
                tag: "Founder project",
                title: "Treasure hunt game",
                body: "A Java treasure-hunt game with illustrated scenes. A small one, and a fun one.",
                stack: ["Java", "Maven"],
                href: "https://github.com/Muhammad-Usman-ayyaz/final-project",
              },
            ].map((p) => (
              <li key={p.title} data-reveal className="flex flex-col rounded-xl border border-line bg-raised/40 p-6">
                <div>
                  <Badge tone="default">{p.tag}</Badge>
                </div>
                <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{p.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>
                  ))}
                </div>
                {(p.live || p.href) && (
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-brand-ink hover:text-ink">
                        Try it live
                      </a>
                    )}
                    {p.href && (
                      <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-brand-ink hover:text-ink">
                        See the code on GitHub
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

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
