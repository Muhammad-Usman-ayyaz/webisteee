export type Tier = "Starter" | "Growth" | "Custom";

export const services = [
  {
    slug: "websites",
    title: "Websites",
    tier: "Starter" as Tier,
    blurb: "A clear, fast website that explains what you do and makes it easy to get in touch or book.",
    items: ["Business and corporate websites", "Landing pages", "Website redesigns", "Online booking pages"],
    problem: "Your current site is outdated, slow on phones, or doesn't bring in enquiries.",
  },
  {
    slug: "ai-assistants",
    title: "AI assistants",
    tier: "Growth" as Tier,
    blurb: "A chat assistant that answers customer questions from your own information and books appointments.",
    items: ["Website chatbots", "WhatsApp assistants", "Knowledge-base assistants", "Lead capture and hand-off to you"],
    problem: "Customers message after hours and wait too long for a reply.",
  },
  {
    slug: "business-systems",
    title: "Business systems",
    tier: "Growth" as Tier,
    blurb: "Simple software that replaces spreadsheets and paper: customers, stock, orders and invoices in one place.",
    items: ["CRM", "Inventory and stock", "Booking and scheduling", "Dashboards and reports"],
    problem: "Stock, customers and orders live in spreadsheets, notebooks and chat threads.",
  },
  {
    slug: "automation",
    title: "Automation",
    tier: "Growth" as Tier,
    blurb: "Connect the tools you already use so repeat tasks happen on their own.",
    items: ["Email and follow-up workflows", "Invoice and document automation", "Appointment reminders", "Data sync between apps"],
    problem: "Your team re-types the same information into several tools every day.",
  },
  {
    slug: "e-commerce",
    title: "Online stores",
    tier: "Growth" as Tier,
    blurb: "A store that is easy to run: products, orders, payments and shipping set up properly.",
    items: ["Online stores", "Order management", "Payment and shipping integrations"],
    problem: "You want to sell online but don't want a complicated platform to manage.",
  },
  {
    slug: "custom-software",
    title: "Custom software",
    tier: "Custom" as Tier,
    blurb: "Portals, POS and management systems built around how your business actually works. Scoped case by case.",
    items: ["Customer and vendor portals", "POS and sales systems", "Management software for your industry", "Integrations with existing software"],
    problem: "Off-the-shelf software doesn't fit your process, and workarounds keep growing.",
  },
];

export const industries = [
  {
    slug: "auto-repair-dealerships",
    name: "Auto repair and dealerships",
    summary: "Fewer missed calls, easier bookings and a clear view of stock and jobs.",
    problems: [
      "Service bookings arrive by phone and chat, and some get lost.",
      "Parts stock is tracked by hand, so jobs wait for parts that ran out.",
      "Customers don't get reminders for services and follow-ups.",
    ],
    solutions: [
      "A website with online service booking and clear service pages.",
      "An inventory system with low-stock alerts for parts.",
      "Automatic reminders by email or WhatsApp.",
    ],
    features: ["Online booking", "Parts and stock tracking", "Job cards and invoices", "Customer service history", "AI assistant for common questions"],
    demo: "Workshop website and booking (concept demo)",
  },
  {
    slug: "medical-clinics",
    name: "Medical and dental clinics",
    summary: "Less time on the phone, fewer no-shows, smoother appointment handling.",
    problems: [
      "Reception spends hours answering the same questions and scheduling by phone.",
      "Missed appointments leave gaps in the day.",
      "Patient questions arrive after hours with nobody to answer.",
    ],
    solutions: [
      "An AI assistant that answers common questions and books appointments.",
      "Appointment reminders to reduce no-shows.",
      "A simple booking calendar the reception team controls.",
    ],
    features: ["AI assistant for FAQs and booking", "Appointment reminders", "Clinic booking calendar", "Secure patient enquiry forms"],
    demo: "AI assistant and booking (concept demo)",
    note: "Systems that store medical records need extra privacy and legal review before we take them on.",
  },
  {
    slug: "wholesale-retail",
    name: "Wholesale, retail and distribution",
    summary: "One place for stock, orders, customers and what each customer owes.",
    problems: [
      "Stock counts in spreadsheets are often out of date.",
      "Customer balances and orders are tracked in notebooks or chat.",
      "Reports take hours to put together at the end of the month.",
    ],
    solutions: [
      "An inventory and order system with low-stock alerts.",
      "Customer accounts with balances and payment history.",
      "Dashboards that show sales and stock at a glance.",
    ],
    features: ["Inventory and stock levels", "Orders and invoices", "Customer accounts and balances", "Sales dashboard", "Role-based staff access"],
    demo: "CRM and inventory dashboard (concept demo)",
  },
];

export const demos = [
  {
    slug: "ai-assistant",
    title: "AI business assistant",
    problem: "Customers ask questions and want appointments outside working hours.",
    solution: "A chat assistant that answers from the business's own information and books appointments.",
    status: "In build",
  },
  {
    slug: "crm-inventory",
    title: "CRM and inventory dashboard",
    problem: "Stock, customers and orders are spread across spreadsheets and notebooks.",
    solution: "One dashboard for customers, stock levels, orders and low-stock alerts, with staff roles.",
    status: "In build",
  },
  {
    slug: "workshop-website",
    title: "Auto workshop website",
    problem: "Bookings arrive by phone and some are lost; the website does not help.",
    solution: "A modern website with service pages and online booking, linked to the AI assistant.",
    status: "In build",
  },
];

export const process = [
  { step: "Talk", text: "A short call to understand your problem, your tools and your budget." },
  { step: "Proposal", text: "A written scope: what you get, what is not included, timeline and price." },
  { step: "Agreement", text: "You approve the scope and pay a deposit. We start only after that." },
  { step: "Build and test", text: "We show progress at each milestone and test before every handover." },
  { step: "Launch and support", text: "We deploy, hand over everything you need and offer a monthly support plan." },
];

export const stack = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "WhatsApp Business API", "AI model APIs"];
