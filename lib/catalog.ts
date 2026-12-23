/* R2S2 catalogue: sample data for the prototype. R2S2 sells two things: poshak (dresses for every Thakurji, by deity and line) and ittar (temple attar from Kannauj); every piece, name and price is R2S2's own.
   Products, karigar workshops and reviews are illustrative; product images are AI renders in public/img/p (originals in ../product-renders-original); other photos are Pexels (free licence). */

export type DeityId = "thakur-ji" | "durga-maa" | "laxmi-ji" | "kuber-ji" | "vishnu-ji" | "hanuman-ji" | "shanker-ji" | "ganesh-ji";
export type CategoryId = "poshak" | "ittar";
/* Poshak types from the client's product sheet (PRODUCT AND CATEGEORY DETAIL.xlsx), plus ittar */
export type LineId = "shwetambara" | "dukul" | "suksmavastram" | "makhmal" | "meghambra-duklam" | "kousheyam" | "ittar";
export type FitSystem = "seated" | "standing" | "devi" | "mukut" | "free";
export type Occasion = "daily" | "winter" | "summer" | "festive" | "janmashtami" | "holi" | "navratri" | "basant" | "teej" | "diwali" | "shivratri";

export interface Karigar { workshop: string; lead: string; craft: string; place: string; days: number }
export interface Product {
  slug: string;
  name: string;
  hindi: string;
  tagline: string;
  category: CategoryId;
  line: LineId;
  deities: DeityId[];
  /** Lowest price; with sizePrices, the price of the first size. */
  price: number;
  /** Price per size where it differs by size (ittar by ml). */
  sizePrices?: Record<string, number>;
  images: string[];
  colors?: { name: string; hex: string }[];
  fit: FitSystem;
  sizes: string[];
  fabric: string;
  work: string;
  contents: string[];
  karigar: Karigar;
  occasions: Occasion[];
  badge?: "New" | "Festival edit" | "Bestseller" | "Made to order" | "Limited";
  madeToOrder?: boolean;
  refIdol: string;
  rating: number;
  reviews: number;
  care: string;
  story: string;
  pairsWith?: string[];
}

/* The eight Thakurji from the client's sheet, in its order */
export const DEITIES: { id: DeityId; name: string; hindi: string; img: string; fit: FitSystem; note: string }[] = [
  { id: "thakur-ji", name: "Thakur ji", hindi: "ठाकुर जी", img: "/img/lg/dukul-thakur-ji-front.webp", fit: "seated", note: "Laddu Gopal ji and Shri Krishna" },
  { id: "durga-maa", name: "Durga Maa", hindi: "दुर्गा माँ", img: "/img/p/devi-banarasi-tissue-lehenga.webp", fit: "devi", note: "Mata Rani, seated or standing" },
  { id: "laxmi-ji", name: "Laxmi ji", hindi: "लक्ष्मी जी", img: "/img/p/devi-makhmal-poshak.webp", fit: "devi", note: "Seated on the lotus" },
  { id: "kuber-ji", name: "Kuber ji", hindi: "कुबेर जी", img: "/img/p/zari-potli-set.webp", fit: "seated", note: "Seated murti" },
  { id: "vishnu-ji", name: "Vishnu ji", hindi: "विष्णु जी", img: "/img/p/shyam-dhoti-patka.webp", fit: "standing", note: "Standing murti" },
  { id: "hanuman-ji", name: "Hanuman ji", hindi: "हनुमान जी", img: "/img/p/hanumat-makhmal-chola.webp", fit: "standing", note: "Standing murti" },
  { id: "shanker-ji", name: "Shanker ji", hindi: "शंकर जी", img: "/img/p/mahadev-rudra-shringar.webp", fit: "standing", note: "Standing murti" },
  { id: "ganesh-ji", name: "Ganesh ji", hindi: "गणेश जी", img: "/img/p/lakshmi-ganesh-jodi.webp", fit: "seated", note: "Seated murti" },
];

export const CATEGORIES: { id: CategoryId; name: string; hindi: string; img: string; blurb: string }[] = [
  { id: "poshak", name: "Poshak", hindi: "पोशाक", img: "/img/lg/makhmal-thakur-ji-front.webp", blurb: "Shwetambara, Dukul, Suksmavastram, Makhmal, Meghambra Duklam and Kousheyam, for every Thakurji" },
  { id: "ittar", name: "Ittar", hindi: "इत्र", img: "/img/p/gulab-ittar.webp", blurb: "Ten temple ittars, from chandan and gulab to the R2S2 Special, in 10 to 100 ml" },
];

export const POSHAK_LINES: LineId[] = ["shwetambara", "dukul", "suksmavastram", "makhmal", "meghambra-duklam", "kousheyam"];
export const LINE_IMG: Partial<Record<LineId, string>> = {
  ...Object.fromEntries(POSHAK_LINES.map((l) => [l, `/img/lg/${l}-thakur-ji-front.webp`])), ittar: "/img/p/gulab-ittar.webp",
};
export const LINES: Record<LineId, { name: string; en: string; hindi: string }> = {
  shwetambara: { name: "Shwetambara", en: "White clothes", hindi: "श्वेताम्बर" },
  dukul: { name: "Dukul", en: "Luxury and delicate", hindi: "दुकूल" },
  suksmavastram: { name: "Suksmavastram", en: "Very fine, delicate cloth", hindi: "सूक्ष्मवस्त्रम्" },
  makhmal: { name: "Makhmal", en: "Velvet", hindi: "मखमल" },
  "meghambra-duklam": { name: "Meghambra Duklam", en: "Fine quality", hindi: "मेघाम्बर दुकूलम्" },
  kousheyam: { name: "Kousheyam", en: "Silk, warm as a cocoon", hindi: "कौशेयम्" },
  ittar: { name: "Ittar", en: "Temple ittar", hindi: "इत्र" },
};

/* ---------- Sizing: idol height, base to head, crown excluded ---------- */
export interface SizeRow { size: string; min: number; max: number; market?: string; extra: string }
export const SIZE_TABLES: Record<Exclude<FitSystem, "free">, { title: string; short: string; measure: string; extraLabel: string; unit: "in" | "cm"; rows: SizeRow[] }> = {
  seated: {
    title: "Seated: Thakur ji (Laddu Gopal ji), Ganesh ji, Kuber ji",
    short: "Seated",
    measure: "Base of the idol to the top of the head, crown excluded",
    extraLabel: "Ghera",
    unit: "in",
    rows: [
      { size: "2", min: 1.5, max: 2.25, market: "No. 0–1", extra: "14 cm" },
      { size: "3", min: 2.25, max: 3.25, market: "No. 2–3", extra: "19 cm" },
      { size: "4", min: 3.25, max: 4, market: "No. 4–5", extra: "24 cm" },
      { size: "5", min: 4, max: 5, market: "No. 6", extra: "29 cm" },
      { size: "6", min: 5, max: 6, market: "No. 7–8", extra: "34 cm" },
      { size: "8", min: 6, max: 8, market: "No. 9–10", extra: "44 cm" },
      { size: "10", min: 8, max: 10, market: "No. 11–12", extra: "54 cm" },
      { size: "12", min: 10, max: 12.5, market: "No. 13–14", extra: "64 cm" },
    ],
  },
  standing: {
    title: "Standing: Vishnu ji, Hanuman ji, Shanker ji, standing Thakur ji",
    short: "Standing",
    measure: "Feet to the top of the head, pedestal and crown excluded",
    extraLabel: "Jama length",
    unit: "in",
    rows: [
      { size: "6", min: 5, max: 7, extra: "11 cm" },
      { size: "8", min: 7, max: 9, extra: "15 cm" },
      { size: "10", min: 9, max: 11, extra: "19 cm" },
      { size: "12", min: 11, max: 13.5, extra: "23 cm" },
      { size: "15", min: 13.5, max: 16.5, extra: "29 cm" },
      { size: "18", min: 16.5, max: 20, extra: "35 cm" },
      { size: "24", min: 20, max: 26, extra: "46 cm" },
    ],
  },
  devi: {
    title: "Devi: Durga Maa, Laxmi ji",
    short: "Devi",
    measure: "Seat or feet to the top of the head, mukut excluded",
    extraLabel: "Lehenga length",
    unit: "in",
    rows: [
      { size: "6", min: 5, max: 7.5, extra: "9 cm" },
      { size: "9", min: 7.5, max: 10.5, extra: "13 cm" },
      { size: "12", min: 10.5, max: 13.5, extra: "17 cm" },
      { size: "15", min: 13.5, max: 16.5, extra: "21 cm" },
      { size: "18", min: 16.5, max: 21, extra: "26 cm" },
      { size: "24", min: 21, max: 27, extra: "34 cm" },
    ],
  },
  mukut: {
    title: "Mukut: by idol height",
    short: "Mukut",
    measure: "Idol height, then we match the crown's inner diameter",
    extraLabel: "Inner diameter",
    unit: "in",
    rows: [
      { size: "2.5", min: 1.5, max: 3, extra: "2.5 cm" },
      { size: "3", min: 3, max: 4, extra: "3 cm" },
      { size: "3.5", min: 4, max: 5, extra: "3.5 cm" },
      { size: "4.5", min: 5, max: 7, extra: "4.5 cm" },
      { size: "5.5", min: 7, max: 9, extra: "5.5 cm" },
      { size: "6.5", min: 9, max: 12.5, extra: "6.5 cm" },
    ],
  },
};

const SEATED = ["2", "3", "4", "5", "6", "8", "10", "12"];
const STANDING = ["6", "8", "10", "12", "15", "18", "24"];
const DEVI = ["6", "9", "12", "15", "18", "24"];
const MUKUT = ["2.5", "3", "3.5", "4.5", "5.5", "6.5"];

const K = {
  shyama: { workshop: "Shyama Kunj", lead: "Rukmini Devi", craft: "Velvet, zardozi and mukaish", place: "Vrindavan, Uttar Pradesh", days: 9 },
  gota: { workshop: "Gota Ghar", lead: "Salim Bhai", craft: "Gota patti", place: "Jaipur, Rajasthan", days: 7 },
  banaras: { workshop: "Kashi Zari Co-op", lead: "Ramesh Maurya", craft: "Banarasi brocade and tissue", place: "Varanasi, Uttar Pradesh", days: 18 },
  mor: { workshop: "Mor Shilp", lead: "Gopal Soni", craft: "Kundan, polki and peacock feather", place: "Mathura, Uttar Pradesh", days: 6 },
  chikan: { workshop: "Chikan Circle", lead: "Nasreen Begum", craft: "Chikankari on mulmul", place: "Lucknow, Uttar Pradesh", days: 10 },
  bagru: { workshop: "Bagru Chhapa", lead: "Kalu Ram Chhipa", craft: "Hand-block printing", place: "Bagru, Rajasthan", days: 5 },
  chanderi: { workshop: "Chanderi Handloom Collective", lead: "Shabana Ansari", craft: "Chanderi weaving", place: "Chanderi, Madhya Pradesh", days: 8 },
  oon: { workshop: "Oon Ghar", lead: "Kamla Negi", craft: "Hand-knitting and wool tilla", place: "Ludhiana, Punjab", days: 8 },
  sheesham: { workshop: "Saharanpur Kaarkhana", lead: "Iqbal Ahmed", craft: "Sheesham carving", place: "Saharanpur, Uttar Pradesh", days: 12 },
  silver: { workshop: "Chandi Gali", lead: "Mohan Verma", craft: "Silver, hand-chased", place: "Mathura, Uttar Pradesh", days: 6 },
  pital: { workshop: "Moradabad Pital Ghar", lead: "Shakeel Ahmed", craft: "Brass casting and polishing", place: "Moradabad, Uttar Pradesh", days: 7 },
  attar: { workshop: "Kannauj Deg-Bhapka", lead: "Raghav Pathak", craft: "Rose attar, distilled in copper", place: "Kannauj, Uttar Pradesh", days: 30 },
} satisfies Record<string, Karigar>;

const CARE_TEXTILE = "Dry clean or hand-rinse in cold water. Dry in shade. Store folded in the cotton vastra pouch, away from incense smoke.";
const CARE_WOOL = "Hand-wash cold with a mild wool wash, press out water in a towel and dry flat in shade. Store with a neem sachet.";
const CARE_ITTAR = "Keep the bottle closed, upright and out of sunlight. A drop on the poshak, never on the murti.";
const CARE_METAL = "Wipe with a soft dry cloth after seva. Keep away from water, perfume and sindoor. Store in the box with the silica sachet.";
const ALL: DeityId[] = DEITIES.map((d) => d.id);

/* ---------- Products: one poshak of each type for each Thakurji, as in the client's sheet.
   Prices, ratings and reviews are sample data; images reuse the current renders in public/img/p. ---------- */
type Dress = { id: Exclude<LineId, "ittar">; fabric: string; work: string; karigar: Karigar; occasions: Occasion[]; base: number; care?: string; story: string };
const DRESSES: Dress[] = [
  { id: "shwetambara", fabric: "White cotton silk, mulmul lining", work: "Ivory zari border, hand-finished", karigar: K.chikan, occasions: ["daily", "summer", "basant"], base: 890,
    story: "White for the calm of early seva. A fine zari border keeps it festive enough for an utsav." },
  { id: "dukul", fabric: "Fine silk brocade, organza layer", work: "Zardozi, kundan and pearl work", karigar: K.mor, occasions: ["festive", "diwali", "janmashtami", "navratri"], base: 2450,
    story: "Dukul is the cloth of the shastras' finest shringar: light, rich, and worked by hand for the days that matter." },
  { id: "suksmavastram", fabric: "Very fine mulmul and chanderi", work: "Woven gold buti", karigar: K.chanderi, occasions: ["summer", "daily", "holi"], base: 1190,
    story: "A cloth so fine it sits like air on the murti, for the hot months and long aartis." },
  { id: "makhmal", fabric: "Cotton velvet, mulmul inner layer", work: "Zardozi and hand-set pearl rows", karigar: K.shyama, occasions: ["winter", "festive"], base: 1650,
    story: "Velvet holds warmth without weight. The mulmul inner layer keeps the pile off the murti's finish." },
  { id: "meghambra-duklam", fabric: "Fine cotton silk, cotton lining", work: "Gota-patti and woven border", karigar: K.gota, occasions: ["daily", "festive", "teej"], base: 1350,
    story: "Fine everyday quality, cut to change easily, so Thakurji can be dressed fresh each morning." },
  { id: "kousheyam", fabric: "Pure silk, soft quilted lining", work: "Silk tilla embroidery", karigar: K.banaras, occasions: ["winter", "festive"], base: 1890,
    story: "Kousheyam is silk from the cocoon: smooth on the outside, warm within, for cold mornings and festive nights." },
];

type God = { id: DeityId; short: string; contents: string[]; refIdol: string; mult: number; imgs: Record<Dress["id"], string> };
const GODS: God[] = [
  { id: "thakur-ji", short: "Thakur ji", contents: ["Jama", "Pagdi", "Patka"], refIdol: "4″ Laddu Gopal ji", mult: 1,
    imgs: { shwetambara: "rajkumar-zardozi-poshak", dukul: "yugal-rajsi-tissue-set", suksmavastram: "grishma-mulmul-jhabla", makhmal: "makhmal-moti-poshak", "meghambra-duklam": "gota-phool-poshak", kousheyam: "kambal-oon-poshak" } },
  { id: "durga-maa", short: "Durga Maa", contents: ["Lehenga", "Choli", "Chunari"], refIdol: "9″ Durga Maa", mult: 1.3,
    imgs: { shwetambara: "devi-chanderi-lehenga", dukul: "devi-banarasi-tissue-lehenga", suksmavastram: "devi-chanderi-lehenga", makhmal: "devi-makhmal-poshak", "meghambra-duklam": "gota-lehenga-patka", kousheyam: "devi-oon-lehenga" } },
  { id: "laxmi-ji", short: "Laxmi ji", contents: ["Lehenga", "Choli", "Chunari"], refIdol: "9″ Laxmi ji", mult: 1.3,
    imgs: { shwetambara: "kishori-lehenga", dukul: "lakshmi-ganesh-jodi", suksmavastram: "devi-chanderi-lehenga", makhmal: "devi-makhmal-poshak", "meghambra-duklam": "devi-banarasi-tissue-lehenga", kousheyam: "devi-oon-lehenga" } },
  { id: "kuber-ji", short: "Kuber ji", contents: ["Dhoti", "Angvastra", "Pagdi"], refIdol: "6″ seated Kuber ji", mult: 1.1,
    imgs: { shwetambara: "rajkumar-zardozi-poshak", dukul: "zari-potli-set", suksmavastram: "grishma-mulmul-jhabla", makhmal: "makhmal-moti-poshak", "meghambra-duklam": "gota-phool-poshak", kousheyam: "kambal-oon-poshak" } },
  { id: "vishnu-ji", short: "Vishnu ji", contents: ["Pitambar dhoti", "Angvastra", "Patka"], refIdol: "12″ standing Vishnu ji", mult: 1.2,
    imgs: { shwetambara: "shyam-dhoti-patka", dukul: "yugal-rajsi-tissue-set", suksmavastram: "yugal-grishma-cotton-set", makhmal: "yugal-makhmal-set", "meghambra-duklam": "shyam-dhoti-patka", kousheyam: "yugal-shishir-oon-set" } },
  { id: "hanuman-ji", short: "Hanuman ji", contents: ["Dhoti", "Shoulder cape", "Patka"], refIdol: "12″ standing Hanuman ji", mult: 1.2,
    imgs: { shwetambara: "hanumat-makhmal-chola", dukul: "hanumat-makhmal-chola", suksmavastram: "hanumat-makhmal-chola", makhmal: "hanumat-makhmal-chola", "meghambra-duklam": "hanumat-makhmal-chola", kousheyam: "hanumat-makhmal-chola" } },
  { id: "shanker-ji", short: "Shanker ji", contents: ["Dhoti", "Angvastra", "Rudraksha mala"], refIdol: "12″ standing Shanker ji", mult: 1.2,
    imgs: { shwetambara: "mahadev-rudra-shringar", dukul: "mahadev-rudra-shringar", suksmavastram: "mahadev-rudra-shringar", makhmal: "mahadev-rudra-shringar", "meghambra-duklam": "mahadev-rudra-shringar", kousheyam: "mahadev-rudra-shringar" } },
  { id: "ganesh-ji", short: "Ganesh ji", contents: ["Dhoti", "Dupatta", "Mukut patta"], refIdol: "6″ seated Ganesh ji", mult: 1.1,
    imgs: { shwetambara: "lakshmi-ganesh-jodi", dukul: "lakshmi-ganesh-jodi", suksmavastram: "lakshmi-ganesh-jodi", makhmal: "lakshmi-ganesh-jodi", "meghambra-duklam": "lakshmi-ganesh-jodi", kousheyam: "lakshmi-ganesh-jodi" } },
];
const SIZES_BY_FIT: Record<Exclude<FitSystem, "free" | "mukut">, string[]> = { seated: SEATED, standing: STANDING, devi: DEVI };
/* A few sample badges so the New in and Bestsellers edits have pieces */
const BADGES: Partial<Record<string, Product["badge"]>> = {
  "makhmal-thakur-ji": "Bestseller", "meghambra-duklam-thakur-ji": "Bestseller", "dukul-durga-maa": "Bestseller", "shwetambara-thakur-ji": "New",
  "kousheyam-thakur-ji": "New", "dukul-laxmi-ji": "Festival edit", "dukul-thakur-ji": "Festival edit", "makhmal-hanuman-ji": "Bestseller",
  "kousheyam-durga-maa": "New", "shwetambara-shanker-ji": "New", "dukul-ganesh-ji": "Festival edit", "suksmavastram-vishnu-ji": "New",
};
const round90 = (n: number) => Math.max(490, Math.round(n / 100) * 100 - 10);

/* ---------- Thakur ji (Laddu Gopal): the client's real pieces, photographed front, left and right on the murti,
   plus the poshak laid flat. Names follow the client's sheet; the colour tells two pieces of one type apart. ---------- */
type Real = { slug: string; line: Dress["id"]; colour: string; hindi: string; contents: string[]; badge?: Product["badge"]; price?: number };
const LADDU_GOPAL: Real[] = [
  { slug: "shwetambara-thakur-ji", line: "shwetambara", colour: "White and silver", hindi: "सफ़ेद और चाँदी", contents: ["Jama", "Pagdi", "Patka"], badge: "New" },
  { slug: "meghambra-duklam-thakur-ji", line: "meghambra-duklam", colour: "Royal blue", hindi: "शाही नीला", contents: ["Jama"], badge: "Bestseller" },
  { slug: "dukul-thakur-ji", line: "dukul", colour: "Marigold yellow", hindi: "गेंदा पीला", contents: ["Jama"], badge: "Festival edit" },
  { slug: "dukul-thakur-ji-yellow-blue", line: "dukul", colour: "Yellow and blue", hindi: "पीला और नीला", contents: ["Jama", "Patka"] },
  { slug: "makhmal-thakur-ji", line: "makhmal", colour: "Emerald green", hindi: "पन्ना हरा", contents: ["Jama", "Patka", "Pearl mala"], badge: "Bestseller" },
  { slug: "makhmal-thakur-ji-midnight-blue", line: "makhmal", colour: "Midnight blue", hindi: "गहरा नीला", contents: ["Jama", "Patka", "Pearl mala"] },
  { slug: "suksmavastram-thakur-ji", line: "suksmavastram", colour: "Red gota", hindi: "लाल गोटा", contents: ["Jama", "Patka"] },
  { slug: "kousheyam-thakur-ji", line: "kousheyam", colour: "Red", hindi: "लाल", contents: ["Jama"], badge: "New" },
  { slug: "dukul-thakur-ji-mango", line: "dukul", colour: "Mango yellow", hindi: "आम पीला", contents: ["Jama", "Patka"] },
  { slug: "kousheyam-thakur-ji-rani-pink", line: "kousheyam", colour: "Rani pink", hindi: "रानी गुलाबी", contents: ["Jama", "Patka"] },
];
const LG_VIEWS = ["front", "left", "right", "poshak"];
const REAL_POSHAK: Product[] = LADDU_GOPAL.map((r, n) => {
  const d = DRESSES.find((x) => x.id === r.line)!;
  return {
    slug: r.slug, name: `Thakur ji ${LINES[r.line].name} · ${r.colour}`, hindi: `ठाकुर जी ${LINES[r.line].hindi} · ${r.hindi}`,
    tagline: `${LINES[r.line].name}: ${LINES[r.line].en.toLowerCase()}, in ${r.colour.toLowerCase()}`,
    category: "poshak", line: r.line, deities: ["thakur-ji"], price: r.price ?? d.base,
    images: LG_VIEWS.map((v) => `/img/lg/${r.slug}-${v}.webp`), fit: "seated", sizes: SEATED, fabric: d.fabric, work: d.work,
    contents: r.contents, karigar: d.karigar, occasions: d.occasions, badge: r.badge,
    refIdol: "Laddu Gopal ji", rating: [4.6, 4.7, 4.8, 4.9][n % 4], reviews: 12 + ((n * 37) % 150),
    care: r.line === "kousheyam" ? CARE_WOOL : CARE_TEXTILE, story: d.story,
  } satisfies Product;
});

const GENERATED: Product[] = GODS.filter((g) => g.id !== "thakur-ji").flatMap((g, gi) => DRESSES.map((d, di) => {
  const deity = DEITIES.find((x) => x.id === g.id)!;
  const fit = deity.fit as Exclude<FitSystem, "free" | "mukut">;
  const slug = `${d.id}-${g.id}`;
  const n = (gi + 1) * 6 + di;
  return {
    slug, name: `${g.short} ${LINES[d.id].name}`, hindi: `${deity.hindi} ${LINES[d.id].hindi}`,
    tagline: `${LINES[d.id].name}: ${LINES[d.id].en.toLowerCase()}, for ${g.short}`,
    category: "poshak", line: d.id, deities: [g.id], price: round90(d.base * g.mult),
    images: [`/img/p/${g.imgs[d.id]}.webp`], fit, sizes: SIZES_BY_FIT[fit], fabric: d.fabric, work: d.work,
    contents: g.contents, karigar: d.karigar, occasions: d.occasions, badge: BADGES[slug],
    refIdol: g.refIdol, rating: [4.6, 4.7, 4.8, 4.9][n % 4], reviews: 12 + ((n * 37) % 150),
    care: d.id === "kousheyam" ? CARE_WOOL : CARE_TEXTILE, story: d.story,
  } satisfies Product;
}));

/* ---------- Ittar: the ten from the sheet, each in 10, 20, 30, 60 and 100 ml ---------- */
const ML = ["10 ml", "20 ml", "30 ml", "60 ml", "100 ml"];
const ML_MULT = [1, 1.8, 2.5, 4.5, 7];
type Scent = { id: string; name: string; hindi: string; note: string; img: string; base: number; occasions: Occasion[]; badge?: Product["badge"] };
const SCENTS: Scent[] = [
  { id: "chandan", name: "Chandan", hindi: "चंदन", note: "Sandalwood, warm and quiet", img: "chandan-ittar", base: 345, occasions: ["daily", "winter"], badge: "Bestseller" },
  { id: "bela", name: "Bela", hindi: "बेला", note: "Night jasmine, soft and sweet", img: "mogra-ittar", base: 295, occasions: ["daily", "summer"] },
  { id: "heena", name: "Heena", hindi: "हिना", note: "Heena flowers and spice, deep and warm", img: "kewda-ittar", base: 295, occasions: ["festive", "winter"] },
  { id: "mogra", name: "Mogra", hindi: "मोगरा", note: "Fresh jasmine for summer shringar", img: "mogra-ittar", base: 295, occasions: ["daily", "summer"] },
  { id: "kesar", name: "Kesar", hindi: "केसर", note: "Saffron, rich and golden", img: "gulab-attar", base: 495, occasions: ["festive", "diwali"], badge: "New" },
  { id: "rajnigandha", name: "Rajnigandha", hindi: "रजनीगंधा", note: "Tuberose, full and floral", img: "kewda-ittar", base: 295, occasions: ["daily", "festive"] },
  { id: "kasturi", name: "Kasturi", hindi: "कस्तूरी", note: "Musk notes in a sandalwood base", img: "chandan-ittar", base: 545, occasions: ["festive", "winter"] },
  { id: "gulab", name: "Gulab", hindi: "गुलाब", note: "Rose from Kannauj", img: "gulab-ittar", base: 295, occasions: ["daily", "festive"], badge: "Bestseller" },
  { id: "khas", name: "Khas", hindi: "खस", note: "Vetiver root, cool and earthy", img: "khus-ittar", base: 325, occasions: ["summer"] },
  { id: "r2s2-special", name: "R2S2 Special", hindi: "R2S2 स्पेशल", note: "Our own blend for the mandir", img: "ittar-chaukdi-gift-set", base: 445, occasions: ["festive", "diwali", "daily"], badge: "New" },
];
const ITTAR: Product[] = SCENTS.map((x, i) => {
  const sizePrices = Object.fromEntries(ML.map((m, k) => [m, Math.round((x.base * ML_MULT[k]) / 5) * 5]));
  return {
    slug: `${x.id}-ittar`, name: `${x.name} Ittar`, hindi: `${x.hindi} इत्र`, tagline: x.note,
    category: "ittar", line: "ittar", deities: ALL, price: sizePrices[ML[0]], sizePrices,
    images: [`/img/p/${x.img}.webp`], fit: "free", sizes: ML, fabric: `${x.name} in a sandalwood base`, work: "Distilled in copper, alcohol-free",
    contents: ["Cut-glass bottle with dauber"], karigar: K.attar, occasions: x.occasions, badge: x.badge,
    refIdol: "10 to 100 ml", rating: [4.7, 4.8, 4.6, 4.9][i % 4], reviews: 14 + ((i * 29) % 90), care: CARE_ITTAR,
    story: "Alcohol-free, so it is fit to offer. A drop on the poshak at morning aarti, never on the murti.",
  } satisfies Product;
});

const POSHAK: Product[] = [...REAL_POSHAK, ...GENERATED];
export const PRODUCTS: Product[] = [...POSHAK, ...ITTAR];

/* Old product links (saved bags, past orders, shared links) open the nearest new piece */
const LEGACY: Record<string, string> = {
  "gota-phool-poshak": "meghambra-duklam-thakur-ji", "rajkumar-zardozi-poshak": "shwetambara-thakur-ji", "makhmal-moti-poshak": "makhmal-thakur-ji",
  "kambal-oon-poshak": "kousheyam-thakur-ji", "grishma-mulmul-jhabla": "suksmavastram-thakur-ji", "yugal-makhmal-set": "makhmal-thakur-ji",
  "yugal-rajsi-tissue-set": "dukul-thakur-ji", "yugal-shishir-oon-set": "kousheyam-thakur-ji", "yugal-grishma-cotton-set": "suksmavastram-thakur-ji",
  "kishori-lehenga": "shwetambara-laxmi-ji", "shyam-dhoti-patka": "shwetambara-vishnu-ji", "devi-banarasi-tissue-lehenga": "dukul-durga-maa",
  "devi-makhmal-poshak": "makhmal-durga-maa", "devi-oon-lehenga": "kousheyam-durga-maa", "gota-lehenga-patka": "meghambra-duklam-durga-maa",
  "devi-chanderi-lehenga": "suksmavastram-durga-maa", "lakshmi-ganesh-jodi": "dukul-ganesh-ji", "hanumat-makhmal-chola": "makhmal-hanuman-ji",
  "mahadev-rudra-shringar": "shwetambara-shanker-ji", "mandir-ek-rang-set": "meghambra-duklam-thakur-ji", "oon-mandir-jodi": "kousheyam-thakur-ji",
  "kewda-ittar": "rajnigandha-ittar", "khus-ittar": "khas-ittar", "ittar-chaukdi-gift-set": "r2s2-special-ittar",
};
export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS.find((p) => p.slug === LEGACY[slug]);
/** Price of one piece in the chosen size (ittar is priced by ml). */
export const priceFor = (p: Product, size?: string) => (size && p.sizePrices?.[size]) || p.price;

/* ---------- Collections ---------- */
export interface Collection { slug: string; title: string; hindi?: string; eyebrow: string; blurb: string; img: string; match: (p: Product) => boolean }
export const COLLECTIONS: Collection[] = [
  { slug: "all", title: "Everything", eyebrow: "The full range", blurb: "Every poshak we make, sized by idol height, and our temple ittar.", img: "/img/lg/shwetambara-thakur-ji-front.webp", match: () => true },
  { slug: "bestsellers", title: "Bestsellers", eyebrow: "Ordered again and again", blurb: "The pieces homes come back for, season after season.", img: "/img/lg/makhmal-thakur-ji-front.webp", match: (p) => p.badge === "Bestseller" },
  { slug: "new-in", title: "New in and bestsellers", eyebrow: "Just arrived", blurb: "This season's new pieces, and the ones homes order again and again.", img: "/img/lg/kousheyam-thakur-ji-rani-pink-front.webp", match: (p) => p.badge === "New" || p.badge === "Bestseller" },
  ...DEITIES.map<Collection>((d) => ({
    slug: d.id, title: d.name, hindi: d.hindi, eyebrow: "Shop by Thakurji", blurb: `Poshak and ittar for ${d.name}. ${d.note}.`, img: d.img,
    match: (p) => p.deities.includes(d.id),
  })),
  ...CATEGORIES.map<Collection>((c) => ({
    slug: c.id, title: c.name, hindi: c.hindi, eyebrow: "Shop by category", blurb: c.blurb + ".", img: c.img, match: (p) => p.category === c.id,
  })),
  ...POSHAK_LINES.map<Collection>((l) => ({
    slug: l, title: `${LINES[l].name} poshak`, hindi: LINES[l].hindi, eyebrow: LINES[l].en, blurb: `${LINES[l].name}, ${LINES[l].en.toLowerCase()}: one poshak for each Thakurji.`,
    img: LINE_IMG[l]!, match: (p) => p.line === l && p.category === "poshak",
  })),
  { slug: "winter", title: "Winter wardrobe", hindi: "शिशिर", eyebrow: "Season", blurb: "Wool and velvet for the cold months. Order before the first frost.", img: "/img/lg/makhmal-thakur-ji-midnight-blue-front.webp", match: (p) => p.occasions.includes("winter") },
  { slug: "festive", title: "Festival edit", hindi: "उत्सव", eyebrow: "Festival edits", blurb: "Zari, tissue and festive ittar for the days that matter.", img: "/img/lg/dukul-thakur-ji-front.webp", match: (p) => p.occasions.includes("festive") },
  { slug: "nitya", title: "Daily seva", hindi: "नित्य", eyebrow: "Everyday", blurb: "Soft, washable, ready to offer the day it arrives.", img: "/img/lg/meghambra-duklam-thakur-ji-front.webp", match: (p) => p.occasions.includes("daily") },
  { slug: "basant", title: "Basant Panchami edit", hindi: "बसंत पंचमी", eyebrow: "Festival edit", blurb: "Yellows and marigolds for the first day of spring.", img: "/img/lg/dukul-thakur-ji-mango-front.webp", match: (p) => p.occasions.includes("basant") },
  { slug: "janmashtami", title: "Janmashtami", hindi: "जन्माष्टमी", eyebrow: "Festival edit", blurb: "The night of nights. Dukul and makhmal for Thakur ji.", img: "/img/lg/dukul-thakur-ji-yellow-blue-front.webp", match: (p) => p.occasions.includes("janmashtami") },
  { slug: "holi", title: "Holi", hindi: "होली", eyebrow: "Festival edit", blurb: "Cotton and mulmul in colours that wash out.", img: "/img/p/yugal-grishma-cotton-set.webp", match: (p) => p.occasions.includes("holi") || p.occasions.includes("summer") },
  { slug: "navratri", title: "Navratri", hindi: "नवरात्रि", eyebrow: "Festival edit", blurb: "Lehenga and chunari for Durga Maa.", img: "/img/p/devi-banarasi-tissue-lehenga.webp", match: (p) => p.occasions.includes("navratri") },
  { slug: "teej", title: "Hariyali Teej", hindi: "तीज", eyebrow: "Festival edit", blurb: "Greens and gota patti.", img: "/img/p/gota-lehenga-patka.webp", match: (p) => p.occasions.includes("teej") },
  { slug: "diwali", title: "Diwali", hindi: "दीपावली", eyebrow: "Festival edit", blurb: "Dukul poshak for Laxmi ji and Ganesh ji, and ittar to gift.", img: "/img/p/lakshmi-ganesh-jodi.webp", match: (p) => p.occasions.includes("diwali") },
  { slug: "gifting", title: "Gifting", eyebrow: "For someone's Thakurji", blurb: "Pieces that arrive gift-wrapped, with a handwritten card and no prices inside.", img: "/img/p/ittar-chaukdi-gift-set.webp", match: (p) => p.line === "dukul" || p.slug === "r2s2-special-ittar" || p.slug === "kesar-ittar" },
];
/* Old collection links open the nearest new one */
const LEGACY_COLLECTIONS: Record<string, string> = {
  "laddu-gopal": "thakur-ji", "radha-krishna": "thakur-ji", krishna: "thakur-ji", devi: "durga-maa", ganesh: "ganesh-ji", hanuman: "hanuman-ji", shiv: "shanker-ji",
  designer: "meghambra-duklam", luxe: "dukul", woollen: "kousheyam", velvet: "makhmal", summer: "suksmavastram", "made-to-order": "poshak", shivratri: "shanker-ji",
};
export const collectionBySlug = (slug: string) => COLLECTIONS.find((c) => c.slug === slug) ?? COLLECTIONS.find((c) => c.slug === LEGACY_COLLECTIONS[slug]);

/* ---------- Helpers ---------- */
export const deityName = (id: DeityId) => DEITIES.find((d) => d.id === id)?.name ?? id;
export const sizeLabel = (fit: FitSystem, size: string) =>
  fit === "free" ? (size === "Free" ? "Free size" : size) : fit === "mukut" ? `${size} cm` : `${size}″`;
export const sizeRow = (fit: FitSystem, size: string) => (fit === "free" ? undefined : SIZE_TABLES[fit].rows.find((r) => r.size === size));
export const fitRange = (p: Product) => {
  if (p.fit === "free") return p.refIdol;
  const rows = SIZE_TABLES[p.fit].rows.filter((r) => p.sizes.includes(r.size));
  if (!rows.length) return "";
  return `Fits ${rows[0].min}–${rows[rows.length - 1].max}″ ${p.fit === "seated" ? "seated" : p.fit === "devi" ? "Devi" : p.fit === "mukut" ? "idols" : "standing"}`;
};
