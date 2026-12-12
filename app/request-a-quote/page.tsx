import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, Section } from "@/components/Page";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Tell us about your project and we will reply with next steps and a written proposal.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Tell us about your project."
        lead="Share the problem, your budget range and timeline. We reply with questions or next steps. A price is only given after we agree the scope."
      />
      <Section>
        <div className="max-w-3xl">
          <EnquiryForm mode="quote" />
        </div>
      </Section>
    </>
  );
}
