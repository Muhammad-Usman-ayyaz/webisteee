// Simple, original, CSS-only previews of our three launch demos.
// They are labelled concept previews: the real clickable demos are built separately.

export function ChatMockup() {
  return (
    <div className="space-y-3 rounded-lg border border-line bg-raised p-4 text-sm" aria-hidden="true">
      <div className="flex items-center gap-2 text-xs text-muted">
        <span className="h-2 w-2 rounded-full bg-brand" /> Sample clinic assistant
      </div>
      <div className="max-w-[80%] rounded-md bg-surface p-3">Hi! Can I book a check-up for Thursday?</div>
      <div className="ml-auto max-w-[80%] rounded-md bg-brand p-3 text-on-brand">
        Yes, Thursday has 10:30 and 15:00 free. Which suits you?
      </div>
      <div className="max-w-[80%] rounded-md bg-surface p-3">10:30 please.</div>
      <div className="ml-auto max-w-[80%] rounded-md bg-brand p-3 text-on-brand">
        Booked. A reminder will be sent the day before.
      </div>
    </div>
  );
}

export function DashboardMockup() {
  const bars = [40, 62, 48, 75, 58, 88, 70];
  const rows = [
    ["Brake pads (set)", "12", "OK"],
    ["Engine oil 5W-30", "3", "Low"],
    ["Air filter", "21", "OK"],
  ];
  return (
    <div className="space-y-4 rounded-lg border border-line bg-raised p-4 text-sm" aria-hidden="true">
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Orders today", "18"],
          ["Low stock", "4"],
          ["Open invoices", "7"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-md bg-surface p-3">
            <div className="text-xs text-muted">{label}</div>
            <div className="font-display text-2xl font-bold">{value}</div>
          </div>
        ))}
      </div>
      <div className="flex h-24 items-end gap-2 rounded-md bg-surface p-3">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-sm bg-brand opacity-80" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="divide-y divide-line rounded-md bg-surface">
        {rows.map(([item, qty, status]) => (
          <div key={item} className="flex items-center justify-between px-3 py-2 text-xs">
            <span>{item}</span>
            <span className="text-muted">{qty} in stock</span>
            <span className={status === "Low" ? "text-brand" : "text-muted"}>{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SiteMockup() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-raised text-sm" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-3 text-xs text-muted">sample-workshop.example</span>
      </div>
      <div className="space-y-3 p-5">
        <div className="font-display text-xl font-bold leading-tight">Honest repairs. Booked in a minute.</div>
        <div className="text-xs text-muted">Sample workshop website with online service booking.</div>
        <div className="inline-block rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-on-brand">
          Book a service
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {["Service", "Tyres", "MOT"].map((s) => (
            <div key={s} className="rounded-md bg-surface p-3 text-center text-xs">
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
