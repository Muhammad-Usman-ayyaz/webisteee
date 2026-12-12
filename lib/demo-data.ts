// Sample data for the concept demos. Every business, person and number here is fictional.

export type StockItem = {
  sku: string;
  name: string;
  category: string;
  stock: number;
  reorder: number;
  price: number;
};

export const sampleInventory: StockItem[] = [
  { sku: "BP-2210", name: "Brake pads (front set)", category: "Brakes", stock: 12, reorder: 10, price: 48 },
  { sku: "EO-5W30", name: "Engine oil 5W-30, 5L", category: "Fluids", stock: 3, reorder: 20, price: 36 },
  { sku: "AF-1180", name: "Air filter", category: "Filters", stock: 21, reorder: 12, price: 14 },
  { sku: "OF-0942", name: "Oil filter", category: "Filters", stock: 6, reorder: 15, price: 9 },
  { sku: "WB-0600", name: "Wiper blades (pair)", category: "Accessories", stock: 34, reorder: 10, price: 22 },
  { sku: "SP-4471", name: "Spark plugs (set of 4)", category: "Ignition", stock: 9, reorder: 8, price: 28 },
  { sku: "BT-60AH", name: "Battery 60Ah", category: "Electrical", stock: 2, reorder: 5, price: 115 },
  { sku: "CL-G12", name: "Coolant G12, 4L", category: "Fluids", stock: 17, reorder: 10, price: 19 },
  { sku: "TB-3301", name: "Timing belt kit", category: "Engine", stock: 4, reorder: 4, price: 140 },
  { sku: "HB-H7", name: "Headlight bulb H7", category: "Electrical", stock: 40, reorder: 15, price: 7 },
];

export type Customer = {
  id: string;
  name: string;
  type: string;
  balance: number;
  lastOrder: string;
  orders: { id: string; date: string; total: number; status: "Paid" | "Unpaid" | "Part paid" }[];
};

export const sampleCustomers: Customer[] = [
  {
    id: "c1",
    name: "Eastside Garage (sample)",
    type: "Trade account",
    balance: 420,
    lastOrder: "2 days ago",
    orders: [
      { id: "#1042", date: "Mon", total: 260, status: "Unpaid" },
      { id: "#1031", date: "Last week", total: 160, status: "Part paid" },
      { id: "#1019", date: "2 weeks ago", total: 310, status: "Paid" },
    ],
  },
  {
    id: "c2",
    name: "Q. Lindqvist (sample)",
    type: "Retail",
    balance: 0,
    lastOrder: "Today",
    orders: [
      { id: "#1044", date: "Today", total: 74, status: "Paid" },
      { id: "#0988", date: "Last month", total: 48, status: "Paid" },
    ],
  },
  {
    id: "c3",
    name: "Fleetline Couriers (sample)",
    type: "Fleet account",
    balance: 1185,
    lastOrder: "Yesterday",
    orders: [
      { id: "#1043", date: "Yesterday", total: 615, status: "Unpaid" },
      { id: "#1036", date: "Last week", total: 570, status: "Unpaid" },
      { id: "#1020", date: "2 weeks ago", total: 890, status: "Paid" },
    ],
  },
  {
    id: "c4",
    name: "M. Okafor (sample)",
    type: "Retail",
    balance: 36,
    lastOrder: "Last week",
    orders: [{ id: "#1033", date: "Last week", total: 36, status: "Unpaid" }],
  },
  {
    id: "c5",
    name: "Hillcrest Motors (sample)",
    type: "Trade account",
    balance: 0,
    lastOrder: "3 days ago",
    orders: [
      { id: "#1039", date: "3 days ago", total: 228, status: "Paid" },
      { id: "#1025", date: "2 weeks ago", total: 402, status: "Paid" },
    ],
  },
];

// Deterministic pseudo-random sales so the chart is identical on server and client.
function seeded(n: number) {
  const x = Math.sin(n * 91.3458) * 47453.5453;
  return x - Math.floor(x);
}
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const salesSeries = {
  "7d": DAYS.map((d, i) => ({ label: d, value: Math.round(900 + seeded(i + 3) * 1400 + (i === 5 ? 700 : 0)) })),
  "30d": Array.from({ length: 30 }, (_, i) => ({
    label: `Day ${i + 1}`,
    value: Math.round(800 + seeded(i + 11) * 1500 + Math.sin(i / 3) * 250),
  })),
};

export const workshopServices = [
  { id: "service", name: "Full service", time: "2 to 3 hours", price: "from $160" },
  { id: "brakes", name: "Brake check", time: "1 hour", price: "from $45" },
  { id: "tyres", name: "Tyre fitting", time: "45 minutes", price: "from $25" },
  { id: "diag", name: "Diagnostics", time: "1 hour", price: "from $60" },
];

export const workshopSlots = ["08:30", "10:00", "11:30", "13:30", "15:00", "16:30"];
