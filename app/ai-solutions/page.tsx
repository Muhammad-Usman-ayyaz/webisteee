import type { Metadata } from "next";
import Button from "@/components/Button";
import { ChatMockup } from "@/components/Mockups";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";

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
        lead="We build assistants for specific jobs, such as answering customers and booking appointments. We do not promise that AI replaces your team."
      >
        <Button href="/contact">Discuss your project</Button>
      </PageHero>

      <Section title="What we build">
        <div className="grid gap-10 lg:grid-cols-2">
          <ul className="space-y-4">
            {items.map(([t, d]) => (
              <li key={t} className="rounded-lg border border-line bg-raised p-5">
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            <ChatMockup />
            <Badge>Concept preview, sample data</Badge>
          </div>
        </div>
      </Section>

      <Section title="What to expect, honestly">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["It uses your information", "The assistant answers from the content you give it. We test it on real questions before launch."],
            ["It has running costs", "AI services charge by usage. We estimate this before you decide and can set a monthly cap."],
            ["You stay in control", "Unusual questions are handed to a person. We review wrong answers and update the assistant after launch."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-line bg-raised p-6">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand title="Want to see if an assistant fits your business?" />
    </>
  );
}
