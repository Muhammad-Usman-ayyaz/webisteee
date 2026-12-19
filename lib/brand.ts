// One place for the agency's name and contact details.
// To rename the agency later, change the values here (and the logo letter follows `mark`).

export const brand = {
  name: "Kova Lab",
  fullName: "Kova Lab",
  mark: "K",
  tagline: "Software and AI that take manual work off your business.",
  description:
    "Kova Lab builds websites, business systems, automation and AI assistants for small and mid-sized businesses.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "kovalabs.tech@gmail.com",
  // International format, digits only (used in the wa.me link).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "923184364804",
  // The same number as shown to visitors.
  phone: "+92 318 4364804",
  // "Book a free assessment" buttons go to the Contact page.
  bookingUrl: "/contact",
  location: "Remote team",
  // Optional: set NEXT_PUBLIC_FORMSPREE_ID (from formspree.io) to have Contact and Request a
  // quote submit there instead of opening the visitor's email app.
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "mgaylnwy",
};

// The people behind the agency, shown on the About page.
export const founders = [
  {
    name: "Laraib Qadeer",
    initial: "L",
    role: "Co-founder and CEO",
    blurb:
      "Leads the company. Talks with clients, shapes the scope of each project and keeps the work on track from the first call to launch.",
    focus: ["Client conversations", "Project scope and planning", "Final sign-off"],
  },
  {
    name: "Usman Ayyaz",
    initial: "U",
    role: "Co-founder and CTO",
    blurb:
      "Leads the technical side. Designs how each system is built, writes the code and makes sure it is tested and running before handover.",
    focus: ["Software and AI engineering", "Testing and hosting", "Technical decisions"],
  },
];

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
