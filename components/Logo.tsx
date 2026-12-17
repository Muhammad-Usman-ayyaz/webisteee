import Link from "next/link";
import { brand } from "@/lib/brand";

/** Brand mark: the lime logo tile with an angular "K" built from two strokes. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
      <rect width="34" height="34" rx="9" fill="#C5F02C" />
      <rect x="0.5" y="0.5" width="33" height="33" rx="8.5" fill="none" stroke="#0A0C0F" strokeOpacity="0.08" />
      <path
        d="M12.5 8.5v17M12.5 17l9-8.5M12.5 17l9 8.5"
        fill="none"
        stroke="#0A0C0F"
        strokeWidth="2.8"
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
