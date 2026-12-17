import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms" lead="The short version of how we work together." />
      <Section>
        <div className="max-w-2xl space-y-4 text-muted">
          <p className="text-sm">Last updated: 17 December 2026</p>
          <p>
            Information on this website is general and does not form a quote or a contract. The three concept demos
            (AI assistant, CRM and inventory, workshop booking) are illustrations built with fictional sample data;
            they are not real client work and no business named in them is a client of ours.
          </p>
          <p>
            Work is only carried out under a written agreement that sets out the scope, price and timeline. Nothing is
            built, charged for, or delivered before that agreement is in place. Prices and delivery dates are given
            only in a written proposal, and a quote is an estimate until confirmed in that proposal.
          </p>
          <p>
            Once a project is agreed, you own what we build for you on final payment, except for third-party tools,
            libraries and services it relies on, which stay under their own licences.
          </p>
          <p>
            If anything on this website is unclear or you want it explained before enquiring, email {brand.email}.
          </p>
        </div>
      </Section>
    </>
  );
}
