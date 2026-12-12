import type { Metadata } from "next";
import { Badge, CtaBand, PageHero, Section } from "@/components/Page";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, AI assistants, business systems, automation, online stores and custom software.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we build, and the problem each one solves."
        lead="Pick the area that matches your problem. Not sure which? Tell us what is slowing you down and we will suggest a starting point."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} id={s.slug} className="rounded-lg border border-line bg-raised p-7">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <Badge>{s.tier === "Custom" ? "Scoped case by case" : s.tier}</Badge>
              </div>
              <p className="mt-3 text-muted">{s.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {s.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="text-brand">
                      +
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-muted">
          Prices depend on scope. We estimate build time, complexity, hosting and any third-party costs, then send a
          written proposal. Larger systems such as full ERP or hospital software are only taken on after a detailed
          assessment, and some may not be a fit for us.
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
