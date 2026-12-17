/** Frame + disclosure shared by every concept demo, so the label is never left off. */
export function DemoDisclosure({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-md border border-amber-300/25 bg-amber-300/[0.06] px-3 py-2 text-[12px] leading-snug text-amber-100/90">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="mt-px shrink-0 text-amber-300">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 7.2v3.8M8 5v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span>
        <strong className="font-semibold text-amber-200">Concept demo.</strong> {children}
      </span>
    </p>
  );
}

export function BrowserFrame({
  url,
  children,
  className = "",
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`theme-dark overflow-hidden rounded-xl border border-line-strong bg-[#0e1013] shadow-[0_40px_120px_-40px_rgba(197,240,44,0.55),0_0_0_1px_rgba(255,255,255,0.03)_inset] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#0e1730] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex max-w-xs flex-1 items-center justify-center gap-1.5 rounded-md bg-white/[0.05] px-3 py-1 text-[11px] text-slate-400">
          <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">
            <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="truncate">{url}</span>
        </div>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`theme-dark relative rounded-[2.4rem] border border-white/15 bg-[#07090b] p-2.5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.04)_inset] ${className}`}
    >
      <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
      <div className="overflow-hidden rounded-[1.9rem] bg-[#0e1013]">{children}</div>
    </div>
  );
}

export function LaptopFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`theme-dark ${className}`}>
      <div className="rounded-t-[1.1rem] border border-white/15 bg-[#07090b] p-2 pb-0 shadow-[0_40px_120px_-40px_rgba(197,240,44,0.5)]">
        <div className="overflow-hidden rounded-t-lg border-x border-t border-white/[0.06] bg-[#0e1013]">{children}</div>
      </div>
      <div className="relative mx-[-4%] h-3.5 rounded-b-xl bg-gradient-to-b from-[#2a3550] to-[#121a2e]" aria-hidden="true">
        <span className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-black/40" />
      </div>
    </div>
  );
}
