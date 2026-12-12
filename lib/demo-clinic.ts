/**
 * Sample business for the AI assistant concept demo.
 *
 * Everything here is invented. To demo another industry, copy this file, change the
 * values and keywords, and point the assistant at the new object: the chat engine,
 * booking flow and optional AI route all read from this one shape.
 */

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type OpeningHours = {
  open: string; // "08:30"
  close: string; // "18:00"
  /** Optional break with no appointments, e.g. lunch. */
  breakStart?: string;
  breakEnd?: string;
} | null; // null = closed

export type BusinessService = {
  id: string;
  name: string;
  price: number | null; // null = free
  priceNote?: string; // e.g. "from"
  minutes: number;
  description: string;
  /** Words people use for this service. Typos are handled by the engine. */
  keywords: string[];
};

export type BusinessFaq = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

export type DemoBusiness = {
  name: string;
  shortName: string;
  initials: string;
  kind: string; // "dental clinic"
  assistantName: string;
  currency: string;
  address: string;
  phone: string;
  email: string;
  timezoneNote: string;
  hours: Record<DayKey, OpeningHours>;
  slotStepMinutes: number;
  /** Share of slots shown as already taken (0 to 1), picked deterministically. */
  takenRatio: number;
  daysAhead: number;
  services: BusinessService[];
  faqs: BusinessFaq[];
  quickReplies: string[];
};

export const demoClinic: DemoBusiness = {
  name: "Brightsmile Dental (sample)",
  shortName: "Brightsmile Dental",
  initials: "BD",
  kind: "dental clinic",
  assistantName: "Brightsmile assistant",
  currency: "$",
  address: "24 Sample Street, Sampletown",
  phone: "555-0142 (sample number)",
  email: "hello@brightsmile.example",
  timezoneNote: "All times are local clinic time.",
  hours: {
    mon: { open: "08:30", close: "18:00", breakStart: "13:00", breakEnd: "14:00" },
    tue: { open: "08:30", close: "18:00", breakStart: "13:00", breakEnd: "14:00" },
    wed: { open: "08:30", close: "18:00", breakStart: "13:00", breakEnd: "14:00" },
    thu: { open: "10:00", close: "19:30", breakStart: "14:00", breakEnd: "15:00" },
    fri: { open: "08:30", close: "16:00", breakStart: "12:30", breakEnd: "13:30" },
    sat: { open: "09:00", close: "13:00" },
    sun: null,
  },
  slotStepMinutes: 30,
  takenRatio: 0.35,
  daysAhead: 6,
  services: [
    {
      id: "checkup",
      name: "Check-up and clean",
      price: 85,
      minutes: 45,
      description: "Full check-up with a scale and polish. X-rays only if the dentist needs them.",
      keywords: ["checkup", "check up", "check", "clean", "cleaning", "scale", "polish", "hygiene", "hygienist", "exam", "examination", "routine"],
    },
    {
      id: "whitening",
      name: "Teeth whitening",
      price: 320,
      minutes: 60,
      description: "In-clinic whitening session, with a short consultation first to check it suits you.",
      keywords: ["whitening", "whiten", "white", "bleach", "bleaching", "brighter", "stains"],
    },
    {
      id: "filling",
      name: "Filling",
      price: 120,
      priceNote: "from",
      minutes: 45,
      description: "Tooth-coloured filling. The final price depends on the size, confirmed before treatment.",
      keywords: ["filling", "fillings", "cavity", "cavities", "hole", "decay", "chipped", "chip"],
    },
    {
      id: "emergency",
      name: "Emergency appointment",
      price: 95,
      minutes: 30,
      description: "Same-day slot for pain, swelling or a broken tooth. Treatment is priced separately.",
      keywords: ["emergency", "urgent", "same day", "asap", "broken", "knocked"],
    },
    {
      id: "children",
      name: "Children's check-up",
      price: 45,
      minutes: 30,
      description: "Gentle check-up for under-16s, with brushing tips for parents.",
      keywords: ["child", "children", "kid", "kids", "son", "daughter", "baby", "toddler", "teen", "teenager", "family"],
    },
    {
      id: "aligners",
      name: "Clear aligner consultation",
      price: null,
      minutes: 30,
      description: "Free consultation for clear aligners (invisible braces), with a treatment estimate.",
      keywords: ["aligner", "aligners", "braces", "invisible", "invisalign", "straighten", "straightening", "crooked", "orthodontic"],
    },
  ],
  faqs: [
    {
      id: "parking",
      question: "Is there parking?",
      answer: "Yes. There's free parking for patients behind the building, including two accessible bays by the entrance. Street parking on Sample Street is pay and display.",
      keywords: ["parking", "park", "car", "drive", "driving", "garage", "accessible", "wheelchair"],
    },
    {
      id: "insurance",
      question: "Do you accept insurance?",
      answer: "We accept most major dental plans. Bring your plan details to your first visit and reception will check your cover before any treatment. Anything not covered is quoted to you first.",
      keywords: ["insurance", "insurer", "insured", "cover", "covered", "plan", "claim", "medical aid"],
    },
    {
      id: "emergencies",
      question: "What should I do in an emergency?",
      answer: "We keep same-day emergency slots for pain, swelling or a broken tooth. Book an emergency appointment here or call the clinic. If you have severe swelling, trouble breathing or heavy bleeding, go to the nearest emergency department straight away.",
      keywords: ["emergency", "urgent", "pain", "painful", "toothache", "ache", "hurts", "hurt", "hurting", "swelling", "swollen", "bleeding", "broken", "abscess"],
    },
    {
      id: "first-visit",
      question: "What happens at my first visit?",
      answer: "Please arrive 10 minutes early to fill in a short health form. Your first visit is a check-up: the dentist looks at your teeth and gums, explains anything they find, and gives you a written plan with prices before any treatment.",
      keywords: ["first", "new patient", "new", "register", "registration", "join", "bring", "expect", "nervous", "anxious"],
    },
    {
      id: "cancellations",
      question: "How do I cancel or move an appointment?",
      answer: "You can cancel or move an appointment free of charge up to 24 hours before. Later cancellations or missed appointments may carry a $30 fee. Just reply to your reminder message or call the clinic.",
      keywords: ["cancel", "cancellation", "cancelling", "reschedule", "rescheduling", "move", "change", "postpone", "late", "miss", "missed", "fee"],
    },
    {
      id: "payment",
      question: "How can I pay?",
      answer: "We take card, cash and bank transfer. For larger treatment plans you can spread the cost over monthly payments, agreed before treatment starts.",
      keywords: ["pay", "payment", "card", "cash", "transfer", "instalment", "installment", "finance", "monthly"],
    },
  ],
  quickReplies: [
    "Book an appointment",
    "Opening hours",
    "Prices",
    "Is there parking?",
    "Do you take insurance?",
  ],
};
