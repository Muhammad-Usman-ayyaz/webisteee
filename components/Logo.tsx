import Link from "next/link";
import { brand } from "@/lib/brand";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${brand.name} home`}>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-md bg-brand font-display text-xl font-bold text-on-brand"
      >
        {brand.mark}
      </span>
      <span className="font-display text-xl font-bold tracking-tight">{brand.name}</span>
    </Link>
  );
}
