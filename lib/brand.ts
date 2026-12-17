// One place for the agency's name and contact details.
// To rename the agency later, change the values here (and the logo letter follows `mark`).

export const brand = {
  name: "Kova Lab",
  fullName: "Kova Lab",
  mark: "K",
  tagline: "Software and AI that take manual work off your business.",
  description:
    "Kova Lab builds websites, business systems, automation and AI assistants for small and mid-sized businesses.",
  // TODO: replace with the real business email before launch (or set NEXT_PUBLIC_CONTACT_EMAIL on Vercel).
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@kovalab.example",
  // TODO: replace with the real WhatsApp number in international format, digits only (or set NEXT_PUBLIC_WHATSAPP).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  // TODO: replace with a real booking link (Cal.com etc.) or set NEXT_PUBLIC_BOOKING_URL.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "/contact",
  location: "Remote team",
  // Optional: set NEXT_PUBLIC_FORMSPREE_ID (from formspree.io) to have Contact and Request a
  // quote submit there instead of opening the visitor's email app.
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
