import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy" lead="What we collect, and what we do with it." />
      <Section>
        <div className="max-w-2xl space-y-4 text-muted">
          <p className="text-sm">Last updated: 17 December 2026</p>
          <p>
            This website does not use analytics or advertising cookies, and nothing you type into the concept demos on
            this site is sent anywhere or stored.{" "}
            {brand.formspreeId
              ? "When you send an enquiry, the details go straight to us through our contact form and are used only to reply to you and prepare a proposal."
              : `When you send an enquiry, your email app opens with a message to ${brand.email}. We use the details you send only to reply to you and to prepare a proposal.`}
          </p>
          <p>
            We keep enquiry details only as long as we need them to respond and, if you become a client, for the
            length of our working relationship and as required by law afterwards.
          </p>
          <p>We do not sell your information, and we do not share it with anyone outside work done for you.</p>
          <p>
            You can ask what we hold about you, ask us to correct it, or ask us to delete it, at any time, by emailing{" "}
            {brand.email}.
          </p>
        </div>
      </Section>
    </>
  );
}
