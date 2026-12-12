import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy" lead="DRAFT: have this reviewed by a lawyer before launch." />
      <Section>
        <div className="max-w-2xl space-y-4 text-muted">
          <p>
            This website does not use analytics or advertising cookies. When you send an enquiry, your email app opens
            with a message to {brand.email}. We use the details you send only to reply to you and to prepare a proposal.
          </p>
          <p>We do not sell your information. You can ask us to delete what we hold about you at any time by emailing us.</p>
        </div>
      </Section>
    </>
  );
}
