import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import ChatDemo from "@/components/demos/ChatDemo";
import SplitHeading from "@/components/motion/SplitHeading";
import { Badge, Card, Section } from "@/components/Page";
import { brand } from "@/lib/brand";
import { demoClinic } from "@/lib/demo-clinic";

export const metadata: Metadata = {
  title: "AI business assistant demo",
  description:
    "Chat with a sample dental clinic's assistant: ask about hours, prices and parking, and book an appointment. A concept demo with a fictional business.",
  alternates: { canonical: "/demos/ai-assistant" },
};

const does = [
  ["Answers common questions", "Opening hours, prices, parking, insurance and first visits, from the business's own information."],
  ["Books appointments", "Picks a treatment, a day and a free time, then confirms. In a real setup it writes to your calendar."],
  ["Knows its limits", "If it isn't sure, it says so and takes a number so your team can call back."],
] as const;

export default function AiAssistantDemoPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="bg-aurora pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-page px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
          <nav aria-label="Breadcrumb" data-reveal className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/our-work" className="hover:text-ink">
                  Our Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                AI business assistant
              </li>
            </ol>
          </nav>

          <div data-reveal className="mt-6 flex flex-wrap gap-2">
            <Badge tone="concept">Concept demo, sample business, no real bookings are made</Badge>
          </div>

          <SplitHeading
            as="h1"
            text="Chat with a sample clinic's assistant."
            highlight={["assistant."]}
            className="mt-6 max-w-3xl text-[2.3rem] font-semibold leading-[1.05] sm:text-5xl md:text-[3.5rem]"
          />
          <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">
            {demoClinic.name} is a fictional dental clinic. Ask its assistant about opening hours, prices or parking, try a
            question it can&apos;t answer, or book an appointment from start to finish.
          </p>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
            <div data-reveal className="w-full min-w-0">
              <ChatDemo size="tall" />
            </div>

            <aside data-reveal className="space-y-5 lg:sticky lg:top-28" aria-labelledby="demo-panel-title">
              <div className="rounded-xl border border-line bg-raised/50 p-6 backdrop-blur-sm md:p-7">
                <h2 id="demo-panel-title" className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  The problem it solves
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed">
                  Patients message in the evening and at weekends, when nobody is at the desk. Questions go unanswered,
                  and people who wanted to book go elsewhere.
                </p>

                <h2 className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-muted">What the assistant does</h2>
                <ul className="mt-4 space-y-4">
                  {does.map(([t, d]) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                        <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">
                          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span>
                        <span className="block font-semibold">{t}</span>
                        <span className="mt-0.5 block text-sm text-muted">{d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-brand/40 bg-gradient-to-br from-brand/20 via-raised/60 to-accent/10 p-6 md:p-7">
                <p className="text-xl font-semibold leading-snug">Want this for your business?</p>
                <p className="mt-2 text-sm text-muted">
                  We set it up with your own services, prices and policies, and connect bookings to the calendar you
                  already use.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href={brand.bookingUrl} size="md" magnetic arrow>
                    Book a free assessment
                  </Button>
                  <Button href="/ai-solutions" size="md" variant="quiet">
                    About AI solutions
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Section tone="light" eyebrow="Behind the demo" title="How a real version differs">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["Your information, not ours", "This demo answers from a short sample file. A real assistant uses your own services, prices, FAQs and policies, and we test it on real questions before launch."],
            ["Connected bookings", "Here, nothing is saved. A real version checks your live calendar, books the slot and sends a confirmation and reminder by email or WhatsApp."],
            ["You see every conversation", "Your team can read chats, take over at any point and correct answers. Anything unusual is passed to a person."],
          ].map(([t, d]) => (
            <Card key={t} className="bg-raised shadow-[0_12px_32px_-16px_rgba(15,23,42,0.15)]">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] text-muted">{d}</p>
            </Card>
          ))}
        </div>
        <p data-reveal className="mt-10 text-sm text-muted">
          More concept demos:{" "}
          <Link href="/our-work#crm-inventory" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current">
            CRM and inventory dashboard
          </Link>{" "}
          and{" "}
          <Link href="/our-work#workshop-website" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current">
            auto workshop booking website
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
