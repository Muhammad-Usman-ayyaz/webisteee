"use client";

import { useRef, useState } from "react";
import { brand } from "@/lib/brand";

type Props = { mode: "contact" | "quote" };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field =
  "peer w-full rounded-lg border border-line-strong bg-white/[0.03] px-4 py-3 text-[16px] text-ink transition-colors placeholder:text-slate-500 hover:border-white/25 focus:border-accent/70 focus:bg-white/[0.05] focus:outline-none aria-[invalid=true]:border-rose-400/70";
const label = "mb-2 block text-sm font-medium";

function validate(data: FormData): Errors {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const e: Errors = {};
  if (!get("name")) e.name = "Please tell us your name.";
  if (!get("email")) e.email = "Please add your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) e.email = "That email address doesn't look right.";
  if (get("message").length < 10) e.message = "A sentence or two helps us reply usefully (10 characters minimum).";
  return e;
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <p id={id} className={`mt-1.5 flex items-center gap-1.5 text-[13px] text-rose-300 ${msg ? "animate-fade-up" : "hidden"}`}>
      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 4.8v3.6M8 10.8v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {msg}
    </p>
  );
}

export default function EnquiryForm({ mode }: Props) {
  const [status, setStatus] = useState<"idle" | "opening" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);
  const [body, setBody] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function revalidate() {
    if (touched && formRef.current) setErrors(validate(new FormData(formRef.current)));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = validate(data);
    setTouched(true);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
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
    const subject = `${mode === "quote" ? "Quote request" : "Enquiry"} from ${get("name")}`;
    setBody(`Subject: ${subject}\n\n${lines.join("\n")}`);

    if (brand.formspreeId) {
      setStatus("opening");
      try {
        const res = await fetch(`https://formspree.io/f/${brand.formspreeId}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (res.ok) setStatus("sent");
        else setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }

    setStatus("opening");
    window.setTimeout(() => {
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      setStatus("sent");
    }, 500);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (status === "sent") {
    return (
      <div className="animate-fade-up rounded-xl border border-emerald-300/25 bg-emerald-300/[0.05] p-6 md:p-8" role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
          <svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-5 text-xl font-semibold">
          {brand.formspreeId ? "Message sent" : "Your email app should now be open"}
        </h2>
        <p className="mt-2 text-muted">
          {brand.formspreeId ? (
            <>We&apos;ve got your message and will reply at the email you gave.</>
          ) : (
            <>
              Your message is ready to send to <span className="text-ink">{brand.email}</span>. Press send in your email app
              to reach us. If nothing opened, copy the message and email it to us directly.
            </>
          )}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-line-strong px-4 py-2 text-sm font-semibold transition-colors hover:border-accent/50"
          >
            {copied ? "Copied" : "Copy message"}
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setTouched(false);
              setErrors({});
            }}
            className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Edit or start again
          </button>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="animate-fade-up rounded-xl border border-rose-300/25 bg-rose-300/[0.05] p-6 md:p-8" role="alert">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-400/15 text-rose-300">
          <svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M8 4.8v3.6M8 10.8v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
        <h2 className="mt-5 text-xl font-semibold">That didn&apos;t send</h2>
        <p className="mt-2 text-muted">
          Something went wrong submitting the form. Please email us directly at{" "}
          <a href={`mailto:${brand.email}`} className="text-ink underline decoration-line-strong underline-offset-4">
            {brand.email}
          </a>
          , or copy your message below and send it that way.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-line-strong px-4 py-2 text-sm font-semibold transition-colors hover:border-accent/50"
          >
            {copied ? "Copied" : "Copy message"}
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setTouched(false);
              setErrors({});
            }}
            className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Edit or try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={revalidate}
      noValidate
      className="space-y-5"
      aria-label={mode === "quote" ? "Request a quote" : "Contact form"}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Your name <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" />
          <FieldError id="name-err" msg={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="email-err" />
          <FieldError id="email-err" msg={errors.email} />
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
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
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
              <option>Digital transformation</option>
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
          {mode === "quote" ? "What problem are you trying to solve?" : "How can we help?"}{" "}
          <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <textarea id="message" name="message" rows={5} required className={field} aria-invalid={!!errors.message} aria-describedby="message-err" />
        <FieldError id="message-err" msg={errors.message} />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "opening"}
          className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand px-6 py-3.5 font-semibold text-on-brand shadow-[0_0_0_1px_rgba(10,12,15,0.35)_inset,0_10px_30px_-10px_rgba(197,240,44,0.9)] transition-all hover:bg-[#d4ff3f] disabled:cursor-wait disabled:opacity-80"
        >
          {status === "opening" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
              {brand.formspreeId ? "Sending…" : "Opening your email app…"}
            </>
          ) : mode === "quote" ? (
            "Send quote request"
          ) : (
            "Send message"
          )}
        </button>
        <p className="text-sm text-muted" role="status">
          {brand.formspreeId
            ? "Sends your message straight to us."
            : `Opens your email app with your message ready to send to ${brand.email}.`}
        </p>
      </div>
    </form>
  );
}
