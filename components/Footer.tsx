import Link from "next/link";
import Logo from "./Logo";
import { brand, nav } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm text-muted">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/request-a-quote" className="hover:text-ink">
            Request a quote
          </Link>
        </nav>
        <div className="space-y-2 text-sm text-muted">
          <p className="font-semibold text-ink">Talk to us</p>
          <p>
            <a href={`mailto:${brand.email}`} className="hover:text-ink">
              {brand.email}
            </a>
          </p>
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
      <div className="border-t border-line px-5 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {brand.fullName}. Demos shown on this site are concept projects with sample data.
      </div>
    </footer>
  );
}
