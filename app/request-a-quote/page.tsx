import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero } from "@/components/Page";
import { brand } from "@/lib/brand";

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
        highlight={["project."]}
        lead="Share the problem, your budget range and timeline. We reply with questions or next steps. A price is only given after we agree the scope."
      />
      <section className="relative">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
          <div data-reveal className="rounded-xl border border-line bg-gradient-to-b from-raised/70 to-raised/20 p-6 shadow-[0_40px_120px_-60px_rgba(197,240,44,0.6)] md:p-10">
            <EnquiryForm mode="quote" />
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            Prefer to talk first? Email{" "}
            <a className="break-all font-medium text-brand-ink hover:text-ink" href={`mailto:${brand.email}`}>
              {brand.email}
            </a>{" "}
            or WhatsApp{" "}
            <a className="font-medium text-brand-ink hover:text-ink" href={`https://wa.me/${brand.whatsapp}`}>
              {brand.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
