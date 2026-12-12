"use client";

import { useState } from "react";
import Button from "../Button";
import ChatDemo from "./ChatDemo";
import DashboardDemo from "./DashboardDemo";
import WorkshopDemo from "./WorkshopDemo";

const TABS = [
  { id: "crm", label: "CRM and inventory", Demo: DashboardDemo },
  {
    id: "ai",
    label: "AI assistant",
    Demo: () => (
      <div className="mx-auto max-w-xl">
        <ChatDemo />
        <div className="mt-6 flex justify-center">
          <Button href="/demos/ai-assistant" size="md" variant="quiet" arrow>
            Try the full demo
          </Button>
        </div>
      </div>
    ),
  },
  { id: "booking", label: "Booking website", Demo: WorkshopDemo },
];

/** Lets visitors try each concept demo without leaving the page. */
export default function DemoSwitcher() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === active)!;
  return (
    <div>
      <div role="tablist" aria-label="Concept demos" className="no-scrollbar mx-auto mb-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-raised p-1 shadow-sm">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`demo-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls="demo-panel"
            onClick={() => setActive(t.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
              active === t.id ? "bg-ink text-surface shadow" : "text-muted hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${active}`} key={active} className="animate-fade-up">
        <tab.Demo />
      </div>
    </div>
  );
}
