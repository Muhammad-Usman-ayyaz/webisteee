import Link from "next/link";
import Logo from "./Logo";
import { nav } from "@/lib/brand";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-muted md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/request-a-quote"
          className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-on-brand hover:opacity-90"
        >
          Request a quote
        </Link>
      </div>
      {/* Mobile navigation: simple scrollable row, no JavaScript needed */}
      <nav
        aria-label="Main mobile"
        className="flex gap-5 overflow-x-auto border-t border-line px-5 py-2 text-sm text-muted md:hidden"
      >
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap py-1 hover:text-ink">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
