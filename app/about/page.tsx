import type { Metadata } from "next";
import { CtaBand, PageHero, Section } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About",
  description: `About ${brand.fullName}: a small remote team building practical software and AI for businesses.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A small remote team that builds practical software."
        lead={`${brand.fullName} is a small team that builds websites, business systems, automation and AI tools. We work with clients remotely, in English, and aim to be easy to work with: clear scope, plain language, honest advice.`}
      />
      <Section title="How we work">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Plain language", "No jargon. We explain what we are building and why."],
            ["Honest scope", "We say what is included, what is not, and when something is not a good fit."],
            ["Tested before handover", "Everything is tested on phones and desktops before you see it."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-line bg-raised p-6">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Where we are">
        <p className="max-w-2xl text-muted">
          {/* TODO: confirm the exact wording about location before launch. */}
          We are a remote team based in Pakistan, working with clients in different time zones. We agree meeting times
          that suit you and keep work visible so you always know where a project stands.
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
