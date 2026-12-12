import type { Metadata } from "next";
import { Card, CtaBand, PageHero, Section } from "@/components/Page";
import ProcessTimeline from "@/components/ProcessTimeline";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About",
  description: `About ${brand.fullName}: a small remote team building practical software and AI for businesses.`,
};

const principles = [
  ["Plain language", "No jargon. We explain what we are building and why.", "M4 6h16M4 12h10M4 18h7"],
  ["Honest scope", "We say what is included, what is not, and when something is not a good fit.", "M5 4h10l4 4v12H5zM9 13l2 2 4-4"],
  ["Tested before handover", "Everything is tested on phones and desktops before you see it.", "M7 3h10v18H7zM11 18h2"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A small remote team that builds practical software."
        highlight={["practical"]}
        lead={`${brand.fullName} is a small team that builds websites, business systems, automation and AI tools. We work with clients remotely, in English, and aim to be easy to work with: clear scope, plain language, honest advice.`}
      />

      <Section eyebrow="Principles" title="How we work">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {principles.map(([t, d, icon], i) => (
            <Card key={t} className="flex flex-col">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-md border border-brand/40 bg-brand/10 text-accent">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={icon} />
                  </svg>
                </span>
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] text-muted">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <section className="relative border-y border-line bg-gradient-to-b from-raised/50 to-surface">
        <div className="mx-auto grid grid-cols-1 max-w-page gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p data-reveal className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
              <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-transparent to-current" />
              Process
            </p>
            <h2 data-reveal className="mt-5 text-3xl font-semibold leading-[1.1] md:text-[2.75rem]">From first call to launch</h2>
            <p data-reveal className="mt-5 max-w-md text-lg text-muted">
              Clear steps, and nothing gets built before you approve the scope.
            </p>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      <Section tone="light" eyebrow="Location" title="Where we are">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <p data-reveal className="max-w-xl text-lg text-muted">
            {/* TODO: confirm the exact wording about location before launch. */}
            We are a remote team based in Pakistan, working with clients in different time zones. We agree meeting times
            that suit you and keep work visible so you always know where a project stands.
          </p>
          <div data-reveal className="rounded-xl border border-line bg-raised p-6 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.15)]">
            <ul className="space-y-4 text-[15px]">
              {[
                ["Working language", "English"],
                ["Meetings", "At times that suit you"],
                ["Progress", "Shown at each milestone"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                  <span className="text-muted">{k}</span>
                  <span className="text-right font-medium">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
