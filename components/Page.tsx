import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="dot-grid border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        {eyebrow && <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function Section({
  title,
  lead,
  children,
  id,
}: {
  title?: string;
  lead?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      {title && <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">{title}</h2>}
      {lead && <p className="mt-4 max-w-2xl text-muted">{lead}</p>}
      <div className={title ? "mt-10" : ""}>{children}</div>
    </section>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-sm border border-line bg-surface px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-muted">
      {children}
    </span>
  );
}

export function CtaBand({ title = "Tell us what is slowing your business down." }: { title?: string }) {
  return (
    <section className="border-t border-line bg-raised">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
        <h2 className="max-w-xl text-3xl font-bold">{title}</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-md bg-brand px-5 py-3 font-semibold text-on-brand hover:opacity-90">
            Book a free assessment
          </Link>
          <Link href="/request-a-quote" className="rounded-md border border-line px-5 py-3 font-semibold hover:border-muted">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
