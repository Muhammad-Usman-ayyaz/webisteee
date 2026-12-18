import Link from "next/link";
import Magnetic from "./motion/Magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "quiet" | "ghost";
  size?: "md" | "lg";
  magnetic?: boolean;
  arrow?: boolean;
  /** Opens in a new tab (for links that leave this site). */
  external?: boolean;
  className?: string;
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className={className}>
      <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const buttonStyles = {
  base: "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-offset-4",
  primary:
    "bg-brand text-on-brand shadow-[0_0_0_1px_rgba(10,12,15,0.15)_inset,0_10px_30px_-10px_rgba(197,240,44,0.55)] hover:shadow-[0_0_0_1px_rgba(10,12,15,0.2)_inset,0_14px_40px_-10px_rgba(197,240,44,0.75)] hover:bg-[#d4ff3f]",
  quiet: "border border-line-strong bg-white/[0.03] text-ink hover:border-brand-ink/60 hover:bg-white/[0.06]",
  ghost: "text-ink hover:text-brand-ink",
  md: "px-5 py-2.5 text-[15px]",
  lg: "px-6 py-3.5 text-base",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  magnetic = false,
  arrow = false,
  external = false,
  className = "",
}: Props) {
  const link = (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${buttonStyles.base} ${buttonStyles[variant]} ${buttonStyles[size]} ${className}`}
    >
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
        />
      )}
      <span className="relative">{children}</span>
      {arrow && <Arrow className="relative transition-transform duration-300 group-hover/btn:translate-x-0.5" />}
    </Link>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
