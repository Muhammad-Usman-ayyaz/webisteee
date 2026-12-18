import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero } from "@/components/Page";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 20-minute assessment or send us a message.",
};

export default function ContactPage() {
  const wa = brand.whatsapp ? `https://wa.me/${brand.whatsapp}` : null;
  const steps = [
    ["You send a message", "Tell us what is slowing your business down."],
    ["We reply", "We usually reply within one working day."],
    ["A short call", "20 minutes to understand the problem and suggest a first step."],
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a free 20-minute assessment."
        highlight={["free"]}
        lead="Tell us what is slowing your business down. We will tell you honestly whether we can help and what a good first step looks like."
      />
      <section className="relative">
        <div className="mx-auto grid grid-cols-1 max-w-page gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.4fr_0.9fr] lg:gap-14">
          <div data-reveal className="rounded-xl border border-line bg-gradient-to-b from-raised/70 to-raised/20 p-6 shadow-[0_40px_120px_-60px_rgba(197,240,44,0.6)] md:p-10">
            <h2 className="mb-8 text-2xl font-semibold">Send us a message</h2>
            <EnquiryForm mode="contact" />
          </div>
          <aside className="space-y-6">
            <div data-reveal className="rounded-xl border border-line bg-raised/40 p-6">
              <h2 className="text-lg font-semibold">Other ways to reach us</h2>
              <ul className="mt-5 space-y-4 text-[15px]">
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line text-accent">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3.5 6.5l8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">Email</span>
                    <a className="break-all font-medium text-brand-ink hover:text-ink" href={`mailto:${brand.email}`}>
                      {brand.email}
                    </a>
                  </span>
                </li>
                {wa && (
                  <li className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line text-accent">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-sm text-muted">WhatsApp</span>
                      <a className="font-medium text-brand-ink hover:text-ink" href={wa}>
                        {brand.phone}
                      </a>
                    </span>
                  </li>
                )}
              </ul>
            </div>
            <div data-reveal className="rounded-xl border border-line bg-raised/40 p-6">
              <h2 className="text-lg font-semibold">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {steps.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/40 font-mono text-xs text-accent">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-medium">{t}</span>
                      <span className="block text-sm text-muted">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <p data-reveal className="px-1 text-sm text-muted">
              Already know what you need?{" "}
              <Link href="/request-a-quote" className="font-semibold text-brand-ink hover:text-ink">
                Request a quote
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
