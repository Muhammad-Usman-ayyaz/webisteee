import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Page";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms" lead="DRAFT: have this reviewed by a lawyer before launch." />
      <Section>
        <div className="max-w-2xl space-y-4 text-muted">
          <p>
            Information on this website is general. Demos are concept projects with sample data and are not real client
            work. Work is only carried out under a written agreement and approved scope. Prices and delivery dates are
            given only in a written proposal.
          </p>
        </div>
      </Section>
    </>
  );
}
