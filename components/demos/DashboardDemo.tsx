"use client";

import { useMemo, useState } from "react";
import { sampleCustomers, sampleInventory, salesSeries, type Customer, type StockItem } from "@/lib/demo-data";
import { DemoDisclosure } from "./DemoShell";

type View = "overview" | "inventory" | "customers";
const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const isLow = (i: StockItem) => i.stock <= i.reorder;

const NAV: { id: View; label: string; icon: React.ReactNode }[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <path d="M3 13V8M8 13V3M13 13V6" strokeLinecap="round" />,
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: <path d="M2.5 5L8 2.5 13.5 5v6L8 13.5 2.5 11zM2.5 5L8 7.5 13.5 5M8 7.5v6" strokeLinejoin="round" />,
  },
  {
    id: "customers",
    label: "Customers",
    icon: <path d="M6 7a2.3 2.3 0 1 0 0-4.6A2.3 2.3 0 0 0 6 7zM1.8 13.5c.4-2.3 2.1-3.6 4.2-3.6s3.8 1.3 4.2 3.6M11 3a2.2 2.2 0 0 1 0 4.2M12.2 9.9c1.2.4 1.9 1.6 2.1 3.1" strokeLinecap="round" />,
  },
];

function StatusTag({ low }: { low: boolean }) {
  return low ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
      <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M6 1.5l4.5 8H1.5z" fill="currentColor" /></svg>
      Low
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
      <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      OK
    </span>
  );
}

/* ------------------------------ Sales chart ------------------------------ */
function SalesChart() {
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [hover, setHover] = useState<number | null>(null);
  const data = salesSeries[range];
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 1000) * 1000;
  const total = data.reduce((a, d) => a + d.value, 0);
  const ticks = [max, max / 2, 0];

  return (
    <div className="rounded-lg border border-line bg-raised/60 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[12px] text-muted">Sales, {range === "7d" ? "last 7 days" : "last 30 days"}</p>
          <p className="mt-0.5 text-2xl font-semibold tabular-nums">{money(total)}</p>
        </div>
        <div className="flex rounded-full border border-line p-0.5 text-[12px]" role="group" aria-label="Date range">
          {(["7d", "30d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={range === r}
              onClick={() => {
                setRange(r);
                setHover(null);
              }}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${range === r ? "bg-white/10 text-ink" : "text-muted hover:text-ink"}`}
            >
              {r === "7d" ? "7 days" : "30 days"}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-[auto_1fr] gap-3">
        {/* Y axis */}
        <div className="flex h-40 flex-col justify-between text-right text-[10px] tabular-nums text-muted" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} className="-translate-y-1/2 first:translate-y-0 last:translate-y-0">{t >= 1000 ? `${t / 1000}k` : t}</span>
          ))}
        </div>
        <div className="relative h-40" onMouseLeave={() => setHover(null)}>
          {/* Recessive gridlines */}
          {ticks.map((t, i) => (
            <span key={t} aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-white/[0.07]" style={{ top: `${(i / (ticks.length - 1)) * 100}%` }} />
          ))}
          <div className="absolute inset-0 flex items-end" style={{ gap: range === "7d" ? 10 : 3 }}>
            {data.map((d, i) => (
              <button
                key={d.label}
                type="button"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-label={`${d.label}: ${money(d.value)}`}
                className="group relative flex h-full flex-1 items-end focus-visible:outline-offset-1"
              >
                <span
                  className={`block w-full rounded-t-[4px] transition-[height,background-color] duration-500 ease-out ${
                    hover === null || hover === i ? "bg-brand" : "bg-brand/40"
                  } ${hover === i ? "!bg-accent" : ""}`}
                  style={{ height: `${(d.value / max) * 100}%` }}
                />
              </button>
            ))}
          </div>
          {hover !== null && (
            <div
              className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-line-strong bg-[#0e1730] px-2.5 py-1.5 text-[11px] shadow-xl"
              style={{ left: `${((hover + 0.5) / data.length) * 100}%` }}
              role="status"
            >
              <span className="text-muted">{data[hover].label}</span>{" "}
              <span className="font-semibold tabular-nums">{money(data[hover].value)}</span>
            </div>
          )}
        </div>
      </div>
      {range === "7d" && (
        <div className="mt-2 grid grid-cols-[auto_1fr] gap-3 text-[10px] text-muted" aria-hidden="true">
          <span className="invisible">00k</span>
          <div className="flex" style={{ gap: 10 }}>
            {data.map((d) => <span key={d.label} className="flex-1 text-center">{d.label}</span>)}
          </div>
        </div>
      )}
      <table className="sr-only">
        <caption>Daily sales, sample data</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}><th scope="row">{d.label}</th><td>{money(d.value)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------ Views ------------------------------ */
function Overview({ items, customers, go }: { items: StockItem[]; customers: Customer[]; go: (v: View) => void }) {
  const low = items.filter(isLow);
  const owed = customers.reduce((a, c) => a + c.balance, 0);
  const kpis = [
    { label: "Orders this week", value: "46" },
    { label: "Low-stock items", value: String(low.length), alert: low.length > 0 },
    { label: "Owed by customers", value: money(owed) },
    { label: "Active customers", value: String(customers.length) },
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-line bg-raised/60 p-3.5">
            <p className="text-[12px] text-muted">{k.label}</p>
            <p className={`mt-1 text-xl font-semibold tabular-nums ${k.alert ? "text-amber-200" : ""}`}>{k.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.5fr_1fr]">
        <SalesChart />
        <div className="rounded-lg border border-line bg-raised/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold">Needs reordering</p>
            <button type="button" onClick={() => go("inventory")} className="shrink-0 whitespace-nowrap text-[12px] font-medium text-brand-ink hover:text-ink">
              View all
            </button>
          </div>
          <ul className="mt-3 space-y-2.5">
            {low.length === 0 && <li className="text-[13px] text-muted">Everything is above its reorder level.</li>}
            {low.slice(0, 4).map((i) => (
              <li key={i.sku} className="text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate">{i.name}</span>
                  <span className="shrink-0 tabular-nums text-muted">{i.stock} / {i.reorder}</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-amber-300" style={{ width: `${Math.max(6, (i.stock / i.reorder) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Inventory({ items, restock }: { items: StockItem[]; restock: (sku: string) => void }) {
  const [q, setQ] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const shown = items.filter(
    (i) => (!lowOnly || isLow(i)) && `${i.name} ${i.sku} ${i.category}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search inventory</span>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search parts, SKU or category"
            className="w-full rounded-md border border-line bg-white/[0.04] py-2 pl-9 pr-3 text-[16px] placeholder:text-slate-500 focus:border-accent/60 focus:outline-none md:text-[13px]"
          />
        </label>
        <button
          type="button"
          aria-pressed={lowOnly}
          onClick={() => setLowOnly((v) => !v)}
          className={`rounded-md border px-3 py-2 text-[13px] font-medium transition-colors ${
            lowOnly ? "border-amber-300/40 bg-amber-300/10 text-amber-200" : "border-line text-muted hover:text-ink"
          }`}
        >
          Low stock only
        </button>
      </div>
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[560px] text-left text-[13px]">
          <thead className="bg-white/[0.03] text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th scope="col" className="px-3 py-2.5 font-medium">Item</th>
              <th scope="col" className="px-3 py-2.5 font-medium">Stock</th>
              <th scope="col" className="px-3 py-2.5 font-medium">Status</th>
              <th scope="col" className="px-3 py-2.5 text-right font-medium"><span className="sr-only">Action</span></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((i) => (
              <tr key={i.sku} className="border-t border-line transition-colors hover:bg-white/[0.02]">
                <td className="px-3 py-2.5">
                  <div className="font-medium">{i.name}</div>
                  <div className="text-[11px] text-muted">{i.sku} · {i.category} · {money(i.price)}</div>
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 tabular-nums">{i.stock}</span>
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                      <span
                        className={`block h-full rounded-full transition-[width] duration-500 ${isLow(i) ? "bg-amber-300" : "bg-brand"}`}
                        style={{ width: `${Math.min(100, (i.stock / (i.reorder * 2)) * 100)}%` }}
                      />
                    </span>
                  </div>
                  <div className="text-[11px] text-muted">reorder at {i.reorder}</div>
                </td>
                <td className="px-3 py-2.5"><StatusTag low={isLow(i)} /></td>
                <td className="px-3 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => restock(i.sku)}
                    className="rounded-md border border-line px-2.5 py-1 text-[12px] font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
                    aria-label={`Restock ${i.name} by 20`}
                  >
                    + Restock 20
                  </button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr><td colSpan={4} className="px-3 py-8 text-center text-muted">No items match.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Customers({ customers, pay }: { customers: Customer[]; pay: (id: string) => void }) {
  const [sel, setSel] = useState(customers[0].id);
  const c = customers.find((x) => x.id === sel)!;
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-[0.9fr_1.1fr]">
      <ul className="space-y-1.5" aria-label="Customers">
        {customers.map((x) => (
          <li key={x.id}>
            <button
              type="button"
              onClick={() => setSel(x.id)}
              aria-current={x.id === sel}
              className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                x.id === sel ? "border-line-strong bg-white/[0.06]" : "border-transparent hover:bg-white/[0.03]"
              }`}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand/60 to-accent/40 text-[11px] font-semibold">
                {x.name.replace(/\(sample\)/, "").trim().split(" ").map((p) => p[0]).slice(0, 2).join("")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium">{x.name}</span>
                <span className="block text-[11px] text-muted">{x.type}</span>
              </span>
              <span className={`text-[12px] tabular-nums ${x.balance > 0 ? "text-amber-200" : "text-muted"}`}>{money(x.balance)}</span>
            </button>
          </li>
        ))}
      </ul>
      <div key={c.id} className="animate-fade-up rounded-lg border border-line bg-raised/60 p-4">
        <p className="text-[15px] font-semibold">{c.name}</p>
        <p className="text-[12px] text-muted">{c.type} · last order {c.lastOrder}</p>
        <div className="mt-4 flex items-end justify-between gap-3 rounded-md bg-white/[0.04] p-3">
          <div>
            <p className="text-[11px] text-muted">Balance owed</p>
            <p className={`text-xl font-semibold tabular-nums ${c.balance > 0 ? "text-amber-200" : ""}`}>{money(c.balance)}</p>
          </div>
          <button
            type="button"
            disabled={c.balance === 0}
            onClick={() => pay(c.id)}
            className="rounded-md bg-brand px-3 py-1.5 text-[12px] font-semibold text-on-brand transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {c.balance === 0 ? "Paid up" : "Record payment"}
          </button>
        </div>
        <p className="mt-4 text-[11px] uppercase tracking-wider text-muted">Orders</p>
        <ul className="mt-2 divide-y divide-line text-[13px]">
          {c.orders.map((o) => (
            <li key={o.id} className="flex items-center justify-between py-2">
              <span>{o.id} <span className="text-muted">· {o.date}</span></span>
              <span className="flex items-center gap-3">
                <span className="tabular-nums">{money(o.total)}</span>
                <span className={`w-16 text-right text-[11px] ${o.status === "Paid" ? "text-emerald-200" : "text-amber-200"}`}>{o.status}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------ Shell ------------------------------ */
export default function DashboardDemo() {
  const [view, setView] = useState<View>("overview");
  const [items, setItems] = useState(sampleInventory);
  const [customers, setCustomers] = useState(sampleCustomers);
  const [toast, setToast] = useState<string | null>(null);
  const lowCount = useMemo(() => items.filter(isLow).length, [items]);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2200);
  };
  const restock = (sku: string) => {
    setItems((all) => all.map((i) => (i.sku === sku ? { ...i, stock: i.stock + 20 } : i)));
    notify(`Restocked ${items.find((i) => i.sku === sku)?.name} by 20 (sample)`);
  };
  const pay = (id: string) => {
    setCustomers((all) =>
      all.map((c) =>
        c.id === id ? { ...c, balance: 0, orders: c.orders.map((o) => ({ ...o, status: "Paid" as const })) } : c,
      ),
    );
    notify("Payment recorded (sample)");
  };
  const reset = () => {
    setItems(sampleInventory);
    setCustomers(sampleCustomers);
    notify("Sample data reset");
  };

  return (
    <div className="theme-dark relative overflow-hidden rounded-xl border border-line-strong bg-[#0e1013] text-ink shadow-[0_40px_120px_-40px_rgba(197,240,44,0.55)]">
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr]">
        {/* Sidebar / top tabs on mobile */}
        <aside className="border-b border-white/[0.08] bg-[#0a1020] p-3 md:border-b-0 md:border-r md:p-4">
          <div className="mb-4 hidden items-center gap-2 md:flex">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-brand to-accent text-[10px] font-bold text-on-brand">HA</span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">Harbor Auto Parts</span>
              <span className="block text-[10px] text-muted">Fictional business</span>
            </span>
          </div>
          <nav aria-label="Dashboard sections" className="flex gap-1 md:flex-col">
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                aria-current={view === n.id ? "page" : undefined}
                onClick={() => setView(n.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors md:flex-none md:justify-start ${
                  view === n.id ? "bg-white/[0.08] text-ink" : "text-muted hover:bg-white/[0.03] hover:text-ink"
                }`}
              >
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  {n.icon}
                </svg>
                {n.label}
                {n.id === "inventory" && lowCount > 0 && (
                  <span className="ml-auto hidden rounded-full bg-amber-300/15 px-1.5 text-[10px] font-semibold text-amber-200 md:inline">
                    {lowCount}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={reset}
            className="mt-6 hidden w-full rounded-md border border-line px-3 py-1.5 text-[12px] text-muted transition-colors hover:text-ink md:block"
          >
            Reset sample data
          </button>
        </aside>

        <div className="min-w-0 p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h4 className="text-[17px] font-semibold capitalize tracking-tight">{view}</h4>
            <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">Sample data</span>
          </div>
          <div key={view} className="animate-fade-up">
            {view === "overview" && <Overview items={items} customers={customers} go={setView} />}
            {view === "inventory" && <Inventory items={items} restock={restock} />}
            {view === "customers" && <Customers customers={customers} pay={pay} />}
          </div>
          <div className="mt-4">
            <DemoDisclosure>Fictional business and sample data. Changes stay in your browser and reset when you leave the page.</DemoDisclosure>
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line-strong bg-[#0e1730] px-4 py-2 text-[12px] shadow-xl transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
