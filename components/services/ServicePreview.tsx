import type { ServiceIcon } from "@/lib/content";

/** Small illustrative interface for each service. Decorative: the text beside it carries the meaning. */
export default function ServicePreview({ kind }: { kind: ServiceIcon }) {
  return (
    <div aria-hidden="true" className="animate-fade-up relative flex h-full min-h-[230px] flex-col justify-center overflow-hidden rounded-lg border border-line bg-sunken/80 p-5">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/25 blur-3xl" />
      {kind === "web" && (
        <div className="relative overflow-hidden rounded-md border border-line bg-raised">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-white/15" />)}
            <span className="ml-2 flex-1 rounded bg-white/5 px-2 py-0.5 text-[10px] text-muted">your-business.example</span>
          </div>
          <div className="grid grid-cols-[1.3fr_1fr] gap-4 p-4">
            <div className="space-y-2">
              <div className="h-3 w-4/5 rounded bg-white/80" />
              <div className="h-3 w-3/5 rounded bg-white/80" />
              <div className="h-2 w-full rounded bg-white/15" />
              <div className="h-2 w-5/6 rounded bg-white/15" />
              <div className="mt-3 inline-block rounded-full bg-brand px-3 py-1 text-[10px] font-semibold text-on-brand">Book now</div>
            </div>
            <div className="rounded-md bg-gradient-to-br from-brand/40 to-accent/30" />
          </div>
          <div className="grid grid-cols-3 gap-2 px-4 pb-4">
            {["Services", "Pricing", "Contact"].map((t) => (
              <div key={t} className="rounded bg-white/5 px-2 py-2 text-center text-[10px] text-muted">{t}</div>
            ))}
          </div>
        </div>
      )}
      {kind === "ai" && (
        <div className="relative space-y-2.5 text-[12px]">
          <p className="w-fit max-w-[80%] rounded-md rounded-tl-sm bg-white/[0.07] px-3 py-2">Are you open on Saturday?</p>
          <p className="ml-auto w-fit max-w-[80%] rounded-md rounded-tr-sm bg-brand px-3 py-2 text-on-brand">
            Yes, 9:00 to 14:00. Would you like me to book a time?
          </p>
          <p className="w-fit max-w-[80%] rounded-md rounded-tl-sm bg-white/[0.07] px-3 py-2">11:00 please</p>
          <p className="ml-auto flex w-fit items-center gap-2 rounded-md rounded-tr-sm bg-brand px-3 py-2 text-on-brand">
            <svg viewBox="0 0 16 16" width="12" height="12"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            Booked for Saturday 11:00
          </p>
          <p className="pt-1 text-[10px] text-muted">Hands over to your team when it is unsure.</p>
        </div>
      )}
      {kind === "software" && (
        <div className="relative space-y-3 text-[11px]">
          <div className="grid grid-cols-3 gap-2">
            {[["Customers", "248"], ["Open orders", "17"], ["Low stock", "4"]].map(([l, v]) => (
              <div key={l} className="rounded-md border border-line bg-raised p-2.5">
                <div className="text-muted">{l}</div>
                <div className="mt-0.5 text-lg font-semibold">{v}</div>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-md border border-line bg-raised">
            {[["Order #1042", "Packed", "text-accent"], ["Order #1041", "Awaiting payment", "text-amber-200"], ["Order #1040", "Delivered", "text-muted"]].map(([a, b, c]) => (
              <div key={a} className="flex justify-between border-b border-line px-3 py-2 last:border-0">
                <span>{a}</span>
                <span className={c}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {kind === "automation" && (
        <div className="relative flex h-full flex-col justify-center gap-3 text-[12px]">
          {[["New booking", "Trigger"], ["Send confirmation email", "Action"], ["Add to calendar", "Action"], ["Reminder the day before", "Scheduled"]].map(([t, k], i) => (
            <div key={t} className="flex items-center gap-3">
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border text-[10px] font-semibold ${i === 0 ? "border-accent/40 bg-accent/10 text-accent" : "border-line bg-raised text-muted"}`}>
                {i + 1}
              </span>
              <span className="flex-1 rounded-md border border-line bg-raised px-3 py-2">{t}</span>
              <span className="hidden text-[10px] uppercase tracking-wider text-muted sm:inline">{k}</span>
            </div>
          ))}
        </div>
      )}
      {kind === "commerce" && (
        <div className="relative grid grid-cols-3 gap-2.5 text-[11px]">
          {[["Brake pads", "$48"], ["Oil filter", "$12"], ["Wiper set", "$22"]].map(([n, p], i) => (
            <div key={n} className="rounded-md border border-line bg-raised p-2">
              <div className={`aspect-square rounded ${["bg-brand/30", "bg-accent/25", "bg-white/10"][i]}`} />
              <div className="mt-2 truncate">{n}</div>
              <div className="text-muted">{p}</div>
            </div>
          ))}
          <div className="col-span-3 mt-1 flex items-center justify-between rounded-md border border-line bg-raised px-3 py-2.5">
            <span>Cart · 2 items</span>
            <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-semibold text-on-brand">Checkout</span>
          </div>
        </div>
      )}
      {kind === "transform" && (
        <div className="relative flex h-full flex-col justify-center text-[12px]">
          {[["Paper and chat threads", "Today", 100], ["Shared spreadsheet", "Step 1", 66], ["One connected system", "Step 2", 33]].map(([t, s, w], i) => (
            <div key={t as string} className="relative flex gap-4 pb-5 last:pb-0">
              {i < 2 && <span className="absolute left-[11px] top-6 h-[calc(100%-12px)] w-px bg-gradient-to-b from-accent/60 to-line" />}
              <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[10px] ${i === 2 ? "border-accent bg-accent/15 text-accent" : "border-line-strong bg-raised text-muted"}`}>
                {i + 1}
              </span>
              <div className="flex-1">
                <div className="flex justify-between"><span>{t}</span><span className="text-muted">{s}</span></div>
                <div className="mt-1.5 h-1 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand to-accent" style={{ width: `${100 - (w as number) + 20}%` }} />
                </div>
              </div>
            </div>
          ))}
          <p className="mt-4 text-[10px] text-muted">One change at a time, starting where it saves the most hours.</p>
        </div>
      )}
    </div>
  );
}
