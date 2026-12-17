// Static, original previews of the three concept demos, used inside device frames in the
// project showcase. The working versions live in components/demos.

export function ChatMockup() {
  return (
    <div className="space-y-2.5 p-4 pt-10 text-[12px]" aria-hidden="true">
      <div className="mb-4 flex items-center gap-2 border-b border-white/[0.08] pb-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand to-accent text-[9px] font-bold text-on-brand">BD</span>
        <div>
          <div className="text-[12px] font-semibold">Brightsmile Dental</div>
          <div className="text-[10px] text-emerald-300">Assistant · online</div>
        </div>
      </div>
      <div className="w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-white/[0.07] px-3 py-2">Hi! Can I book a check-up for Thursday?</div>
      <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-brand px-3 py-2 text-on-brand">
        Yes, Thursday has 10:30 and 15:00 free. Which suits you?
      </div>
      <div className="w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-white/[0.07] px-3 py-2">10:30 please.</div>
      <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-brand px-3 py-2 text-on-brand">
        Booked. A reminder will be sent the day before.
      </div>
      <div className="flex gap-1.5 pt-2">
        {["Opening hours", "Prices", "Insurance"].map((c) => (
          <span key={c} className="rounded-full border border-accent/30 px-2 py-1 text-[10px] text-accent">{c}</span>
        ))}
      </div>
      <div className="mt-3 rounded-full border border-white/10 px-3 py-2 text-[11px] text-slate-500">Ask a question…</div>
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
    <div className="flex text-[11px]" aria-hidden="true">
      <div className="hidden w-[22%] shrink-0 space-y-1 border-r border-white/[0.06] bg-[#0a1020] p-3 sm:block">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-4 w-4 rounded bg-gradient-to-br from-brand to-accent" />
          <span className="truncate font-semibold">Harbor Auto</span>
        </div>
        {["Overview", "Inventory", "Customers", "Orders"].map((n, i) => (
          <div key={n} className={`rounded px-2 py-1.5 ${i === 0 ? "bg-white/[0.08]" : "text-muted"}`}>{n}</div>
        ))}
      </div>
      <div className="min-w-0 flex-1 space-y-3 p-3.5">
        <div className="grid grid-cols-3 gap-2">
          {[["Orders today", "18"], ["Low stock", "4"], ["Open invoices", "7"]].map(([label, value]) => (
            <div key={label} className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2.5">
              <div className="text-[10px] text-muted">{label}</div>
              <div className={`text-lg font-semibold ${label === "Low stock" ? "text-amber-200" : ""}`}>{value}</div>
            </div>
          ))}
        </div>
        <div className="flex h-24 items-end gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] p-3">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-[3px] bg-brand" style={{ height: `${h}%`, opacity: i === 5 ? 1 : 0.7 }} />
          ))}
        </div>
        <div className="divide-y divide-white/[0.06] rounded-md border border-white/[0.06] bg-white/[0.03]">
          {rows.map(([item, qty, status]) => (
            <div key={item} className="flex items-center justify-between px-3 py-2">
              <span>{item}</span>
              <span className="text-muted">{qty} in stock</span>
              <span className={status === "Low" ? "text-amber-200" : "text-emerald-200"}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteMockup() {
  return (
    <div className="text-[12px]" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <span className="font-semibold">Ridgeway Motors</span>
        <span className="rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold text-on-brand">Book a service</span>
      </div>
      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-[1.2fr_1fr]">
        <div className="space-y-3">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Independent garage</div>
          <div className="text-xl font-semibold leading-tight">Honest repairs. Booked in a minute.</div>
          <div className="text-[11px] text-muted">Sample workshop website with online service booking.</div>
        </div>
        <div className="space-y-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] p-3">
          <div className="text-[10px] text-muted">Choose a time</div>
          <div className="grid grid-cols-3 gap-1">
            {["08:30", "10:00", "11:30", "13:30", "15:00", "16:30"].map((t, i) => (
              <span key={t} className={`rounded py-1 text-center text-[10px] ${i === 2 ? "bg-accent/20 text-accent" : "bg-white/[0.05]"}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 px-5 pb-5">
        {["Full service", "Brake check", "Tyres"].map((s) => (
          <div key={s} className="rounded-md border border-white/[0.06] bg-white/[0.03] p-3 text-center text-[11px]">{s}</div>
        ))}
      </div>
    </div>
  );
}
