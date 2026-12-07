export type Category =
  | "All products"
  | "Sneakers"
  | "Corporate shoes"
  | "Palm slippers"
  | "Sandals";

export type ProductCategory = Exclude<Category, "All products">;

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  image: string;
  imageAlt: string;
  background: string;
  label?: string | null;
};

export const categories: Category[] = [
  "All products",
  "Sneakers",
  "Corporate shoes",
  "Palm slippers",
  "Sandals",
];

export const sizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

export const DELIVERY_THRESHOLD = 100000;
export const DELIVERY_FEE = 3500;
/** Canonical business WhatsApp number in international format: +234 811 438 6070. */
export const DEFAULT_WHATSAPP_NUMBER = "+2348114386070";
export const PHONE_NUMBER_DISPLAY = "08066049217";
export const WHATSAPP_NUMBER_DISPLAY = "08114386070";

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export const money = (value: number) => naira.format(value);

/** Accepts 08114386070, +2348114386070 or 2348114386070 and returns wa.me digits. */
export function normalizeWhatsAppNumber(input: string): string {
  const digits = (input || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  return digits;
}

export function whatsappLink(number: string, message: string): string {
  const recipient = normalizeWhatsAppNumber(number);
  const text = encodeURIComponent(message);
  return recipient ? `https://wa.me/${recipient}?text=${text}` : `https://wa.me/?text=${text}`;
}

export type OrderLine = {
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
};

export type OrderCustomer = {
  name: string;
  phone: string;
  address: string;
  note?: string | null;
};

export function buildOrderMessage(order: {
  reference?: string;
  lines: OrderLine[];
  subtotal: number;
  delivery: number;
  total: number;
  customer: OrderCustomer;
}): string {
  const lines = order.lines.map(
    (line) =>
      `• ${line.name} / EU ${line.size} × ${line.quantity} — ${money(line.unitPrice * line.quantity)}`,
  );
  return [
    "Hi Dynamic Kicks! I'd like to place an order:",
    order.reference ? `Order ref: ${order.reference}` : "",
    "",
    ...lines,
    "",
    `Subtotal: ${money(order.subtotal)}`,
    `Delivery: ${order.delivery === 0 ? "Complimentary" : money(order.delivery)}`,
    `Total: ${money(order.total)}`,
    "",
    `Name: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Delivery address: ${order.customer.address}`,
    order.customer.note ? `Order note: ${order.customer.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export const catalogProducts: Product[] = [
  {
    id: "sprint-one",
    name: "Sprint One",
    subtitle: "Everyday runner · Chalk / Gold",
    category: "Sneakers",
    price: 58000,
    image: "https://images.pexels.com/photos/28381500/pexels-photo-28381500.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "White and grey running shoe with a sculpted sole",
    background: "#e6e5dd",
    label: "New arrival",
  },
  {
    id: "court-73",
    name: "Court 73",
    subtitle: "Low profile · White / Red",
    category: "Sneakers",
    price: 49000,
    image: "https://images.pexels.com/photos/14174472/pexels-photo-14174472.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Clean white court sneaker photographed from the side",
    background: "#e9e8e2",
  },
  {
    id: "dusk-runner",
    name: "Dusk Runner",
    subtitle: "Responsive knit · Slate / Ice",
    category: "Sneakers",
    price: 65000,
    image: "https://images.pexels.com/photos/6748330/pexels-photo-6748330.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Colour-blocked performance sneaker with a cushioned sole",
    background: "#e7d8d4",
    label: "Bestseller",
  },
  {
    id: "motion-low",
    name: "Motion Low",
    subtitle: "Everyday classic · Cloud / Stone",
    category: "Sneakers",
    price: 54000,
    image: "https://images.pexels.com/photos/26852035/pexels-photo-26852035.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Pair of soft grey and white everyday sneakers",
    background: "#e0e0dc",
  },
  {
    id: "frame-02",
    name: "Frame 02",
    subtitle: "Retro court · Ink / Scarlet",
    category: "Sneakers",
    price: 52000,
    image: "https://images.pexels.com/photos/17918935/pexels-photo-17918935.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Black and white retro sneaker with a red detail",
    background: "#d9d8d6",
    label: "Bestseller",
  },
  {
    id: "cloudstride",
    name: "Cloudstride",
    subtitle: "Cushioned daily · White / Ember",
    category: "Sneakers",
    price: 62000,
    image: "https://images.pexels.com/photos/11324548/pexels-photo-11324548.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "White everyday sneaker with a modern low-profile shape",
    background: "#e8d8d2",
  },
  {
    id: "executive-derby",
    name: "Executive Derby",
    subtitle: "Polished leather · Classic black",
    category: "Corporate shoes",
    price: 72000,
    image: "https://images.pexels.com/photos/34279969/pexels-photo-34279969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Classic polished black leather corporate shoes",
    background: "#d9d8d4",
    label: "Workwear",
  },
  {
    id: "heritage-oxford",
    name: "Heritage Oxford",
    subtitle: "Timeless lace-up · Deep brown",
    category: "Corporate shoes",
    price: 68000,
    image: "https://images.pexels.com/photos/6766308/pexels-photo-6766308.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Brown leather oxford shoes on a dark display",
    background: "#dedbd4",
  },
  {
    id: "palm-essential",
    name: "Palm Essential",
    subtitle: "Easy everyday slide · Sand / Black",
    category: "Palm slippers",
    price: 18000,
    image: "https://images.pexels.com/photos/8223777/pexels-photo-8223777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Comfortable slip-on slippers ready for everyday wear",
    background: "#e5ded0",
    label: "Easy comfort",
  },
  {
    id: "palm-flex",
    name: "Palm Flex",
    subtitle: "Soft sole slide · Everyday black",
    category: "Palm slippers",
    price: 22000,
    image: "https://images.pexels.com/photos/38556275/pexels-photo-38556275.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "A colorful display of casual slippers and shoes",
    background: "#e1dbd0",
  },
  {
    id: "coast-sandal",
    name: "Coast Sandal",
    subtitle: "Relaxed straps · Natural tan",
    category: "Sandals",
    price: 26000,
    image: "https://images.pexels.com/photos/5414818/pexels-photo-5414818.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Comfortable everyday sandals in a relaxed outdoor setting",
    background: "#ddd9cf",
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    subtitle: "A little dressed up · Warm gold",
    category: "Sandals",
    price: 32000,
    image: "https://images.pexels.com/photos/6862846/pexels-photo-6862846.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Warm gold sandals arranged on a textured rug",
    background: "#e8dfd3",
    label: "Customer favourite",
  },
];
