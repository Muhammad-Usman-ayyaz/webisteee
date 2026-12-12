// One place for the agency's name and contact details.
// To rename the agency later, change the values here (and the logo letter follows `mark`).

export const brand = {
  name: "Larus",
  fullName: "Larus Digital Solutions",
  mark: "L",
  tagline: "Software and AI that take manual work off your business.",
  description:
    "Larus builds websites, business systems, automation and AI assistants for small and mid-sized businesses.",
  // TODO: replace with the real business email before launch (or set NEXT_PUBLIC_CONTACT_EMAIL on Vercel).
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@larus.example",
  // TODO: replace with the real WhatsApp number in international format, digits only (or set NEXT_PUBLIC_WHATSAPP).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  // TODO: replace with a real booking link (Cal.com etc.) or set NEXT_PUBLIC_BOOKING_URL.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "/contact",
  location: "Remote team",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
