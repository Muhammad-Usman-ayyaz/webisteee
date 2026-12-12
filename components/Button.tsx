import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "quiet";
  className?: string;
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-md px-5 py-3 text-base font-semibold transition-opacity hover:opacity-90";
  const style =
    variant === "primary"
      ? "bg-brand text-on-brand"
      : "border border-line bg-raised text-ink hover:border-muted";
  return (
    <Link href={href} className={`${base} ${style} ${className}`}>
      {children}
    </Link>
  );
}
