"use client";

import { useState } from "react";
import { brand } from "@/lib/brand";

type Props = { mode: "contact" | "quote" };

const field =
  "w-full rounded-md border border-line bg-raised px-4 py-3 text-ink placeholder:text-muted focus:border-brand";
const label = "mb-1.5 block text-sm font-semibold";

export default function EnquiryForm({ mode }: Props) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lines = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Business: ${get("business")}`,
      `Type of business: ${get("industry")}`,
      mode === "quote" ? `Looking for: ${get("need")}` : "",
      mode === "quote" ? `Budget range: ${get("budget")}` : "",
      mode === "quote" ? `Timeline: ${get("timeline")}` : "",
      "",
      get("message"),
    ].filter((l) => l !== "");
    const subject = mode === "quote" ? "Quote request" : "Enquiry";
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(
      `${subject} from ${get("name")}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" aria-label={mode === "quote" ? "Request a quote" : "Contact form"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="business" className={label}>Business name</label>
          <input id="business" name="business" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="industry" className={label}>Type of business</label>
          <input id="industry" name="industry" placeholder="e.g. clinic, workshop, shop" className={field} />
        </div>
      </div>

      {mode === "quote" && (
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="need" className={label}>What do you need?</label>
            <select id="need" name="need" className={field} defaultValue="Not sure yet">
              <option>Not sure yet</option>
              <option>Website</option>
              <option>AI assistant or chatbot</option>
              <option>Business system (CRM, stock, booking)</option>
              <option>Automation</option>
              <option>Online store</option>
              <option>Custom software</option>
            </select>
          </div>
          <div>
            <label htmlFor="budget" className={label}>Budget range</label>
            <select id="budget" name="budget" className={field} defaultValue="Not sure yet">
              <option>Not sure yet</option>
              <option>Under USD 1,000</option>
              <option>USD 1,000 to 3,000</option>
              <option>USD 3,000 to 10,000</option>
              <option>Over USD 10,000</option>
            </select>
          </div>
          <div>
            <label htmlFor="timeline" className={label}>Timeline</label>
            <select id="timeline" name="timeline" className={field} defaultValue="Flexible">
              <option>Flexible</option>
              <option>Within 1 month</option>
              <option>1 to 3 months</option>
              <option>3+ months</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className={label}>
          {mode === "quote" ? "What problem are you trying to solve?" : "How can we help?"}
        </label>
        <textarea id="message" name="message" rows={5} required className={field} />
      </div>

      <button
        type="submit"
        className="rounded-md bg-brand px-6 py-3 font-semibold text-on-brand hover:opacity-90"
      >
        {mode === "quote" ? "Send quote request" : "Send message"}
      </button>
      <p className="text-sm text-muted" role="status">
        {sent
          ? "Your email app should have opened with the message ready to send. If it did not, email us directly."
          : `This opens your email app with your message ready to send to ${brand.email}.`}
      </p>
    </form>
  );
}
