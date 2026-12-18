import Link from "next/link";
import Logo from "./Logo";
import { brand, nav } from "@/lib/brand";
import { services } from "@/lib/content";

export default function Footer() {
  const wa = brand.whatsapp ? `https://wa.me/${brand.whatsapp}` : null;
  return (
    <footer className="hairline-top relative overflow-hidden border-t border-line bg-sunken">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative mx-auto grid grid-cols-1 max-w-page gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="space-y-5 md:col-span-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer: site" className="md:col-span-2">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink">Company</p>
          <ul className="space-y-2.5 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/request-a-quote" className="transition-colors hover:text-ink">
                Request a quote
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Footer: services" className="md:col-span-3">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink">Services</p>
          <ul className="space-y-2.5 text-sm text-muted">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="transition-colors hover:text-ink">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2.5 text-sm text-muted md:col-span-3">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink">Talk to us</p>
          <p>
            <a href={`mailto:${brand.email}`} className="break-all transition-colors hover:text-ink">
              {brand.email}
            </a>
          </p>
          {wa && (
            <p>
              <a href={wa} className="transition-colors hover:text-ink">
                WhatsApp {brand.phone}
              </a>
            </p>
          )}
          <p>{brand.location}</p>
          <p className="pt-2">
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            {" · "}
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
          </p>
        </div>
      </div>
      <div className="relative border-t border-line px-5 py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {brand.fullName}. Demos shown on this site are concept projects with sample data.
      </div>
    </footer>
  );
}
