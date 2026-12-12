import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, Section } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 20-minute assessment or send us a message.",
};

export default function ContactPage() {
  const wa = brand.whatsapp ? `https://wa.me/${brand.whatsapp}` : null;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a free 20-minute assessment."
        lead="Tell us what is slowing your business down. We will tell you honestly whether we can help and what a good first step looks like."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <EnquiryForm mode="contact" />
          </div>
          <aside className="space-y-4 text-sm">
            <h2 className="text-lg font-semibold">Other ways to reach us</h2>
            <p>
              Email:{" "}
              <a className="text-brand hover:underline" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </p>
            {wa && (
              <p>
                WhatsApp:{" "}
                <a className="text-brand hover:underline" href={wa}>
                  Message us
                </a>
              </p>
            )}
            <p className="text-muted">We usually reply within one working day.</p>
          </aside>
        </div>
      </Section>
    </>
  );
}
