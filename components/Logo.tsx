import Link from "next/link";
import { brand } from "@/lib/brand";

/** Brand mark: an abstract gull in flight (Larus is the gull genus). */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id="larus-mark" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect width="34" height="34" rx="9" fill="url(#larus-mark)" />
      <rect x="0.5" y="0.5" width="33" height="33" rx="8.5" fill="none" stroke="#fff" strokeOpacity="0.25" />
      <path
        d="M7 20.5c3.4-5.6 6.6-6.4 10-1.6 3.4-4.8 6.6-4 10 1.6"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${brand.name} home`}>
      <span className="transition-transform duration-500 ease-out group-hover:-rotate-6">
        <LogoMark />
      </span>
      <span className="text-[19px] font-semibold tracking-tight">{brand.name}</span>
    </Link>
  );
}
