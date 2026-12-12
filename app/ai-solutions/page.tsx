import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import ChatDemo from "@/components/demos/ChatDemo";
import { Card, CtaBand, PageHero, Section } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "AI Solutions",
  description: "AI chat assistants, WhatsApp assistants and document tools built around your business information.",
};

const items = [
  ["Website chat assistant", "Answers questions from your own FAQs, prices and policies, and passes real enquiries to you."],
  ["WhatsApp assistant", "Handles common messages and bookings on WhatsApp. Needs a verified WhatsApp Business account."],
  ["Knowledge-base assistant", "Lets your staff ask questions about your documents and get answers fast."],
  ["Document processing", "Pulls details out of invoices and forms so they do not need to be typed in."],
  ["Lead qualification", "Asks the right questions and shows you which enquiries are worth a call."],
];

export default function AiPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title="AI assistants that work from your information, and know when to hand over to you."
        highlight={["hand", "over"]}
        lead="We build assistants for specific jobs, such as answering customers and booking appointments. We do not promise that AI replaces your team."
      >
        <Button href={brand.bookingUrl} magnetic arrow>
          Discuss your project
        </Button>
        <Button href="/demos/ai-assistant" variant="quiet">
          Try the demo
        </Button>
      </PageHero>

      <Section id="demo" eyebrow="Concept demo" title="Talk to a sample clinic assistant" lead="Ask about opening hours, prices or parking, book an appointment, or ask something it can't answer to see the hand-off to a person.">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div data-reveal>
            <ChatDemo />
            <p className="mt-4 text-sm text-muted">
              <Link href="/demos/ai-assistant" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current">
                Open the full demo page
              </Link>{" "}
              for more room and an explanation of how a real version works.
            </p>
          </div>
          <div className="space-y-3">
            <h3 data-reveal className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">What we build</h3>
            <ul className="space-y-3">
              {items.map(([t, d], i) => (
                <li key={t} data-reveal className="spotlight flex gap-4 rounded-xl border border-line bg-raised/40 p-5 transition-colors hover:border-line-strong">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <h4 className="font-semibold">{t}</h4>
                    <p className="mt-1 text-sm text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="light" eyebrow="Honest expectations" title="What to expect, honestly">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["It uses your information", "The assistant answers from the content you give it. We test it on real questions before launch."],
            ["It has running costs", "AI services charge by usage. We estimate this before you decide and can set a monthly cap."],
            ["You stay in control", "Unusual questions are handed to a person. We review wrong answers and update the assistant after launch."],
          ].map(([t, d]) => (
            <Card key={t} className="bg-raised shadow-[0_12px_32px_-16px_rgba(15,23,42,0.15)]">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] text-muted">{d}</p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand title="Want to see if an assistant fits your business?" />
    </>
  );
}
