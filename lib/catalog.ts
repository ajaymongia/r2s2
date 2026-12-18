/* R2S2 catalogue: sample data for the prototype. R2S2 sells two things: poshak (dresses for every Thakurji, by deity and line) and ittar (temple attar from Kannauj); every piece, name and price is R2S2's own.
   Products, karigar workshops and reviews are illustrative; product images are AI renders in public/img/p (originals in ../product-renders-original); other photos are Pexels (free licence). */

export type DeityId = "laddu-gopal" | "radha-krishna" | "krishna" | "devi" | "ganesh" | "hanuman" | "shiv";
export type CategoryId = "poshak" | "ittar";
export type LineId = "designer" | "luxe" | "woollen" | "velvet" | "summer" | "ittar";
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
  price: number;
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

export const DEITIES: { id: DeityId; name: string; hindi: string; img: string; fit: FitSystem; note: string }[] = [
  { id: "laddu-gopal", name: "Laddu Gopal", hindi: "लड्डू गोपाल", img: "/img/p/gota-phool-poshak.jpg", fit: "seated", note: "Bal Gopal, seated" },
  { id: "radha-krishna", name: "Radha Krishna", hindi: "राधा कृष्ण", img: "/img/p/yugal-makhmal-set.jpg", fit: "standing", note: "Yugal, standing pair" },
  { id: "krishna", name: "Shri Krishna", hindi: "श्री कृष्ण", img: "/img/p/shyam-dhoti-patka.jpg", fit: "standing", note: "Standing, with bansuri" },
  { id: "devi", name: "Mata Rani", hindi: "माता रानी", img: "/img/p/devi-banarasi-tissue-lehenga.jpg", fit: "devi", note: "Durga, Lakshmi, Vaishno" },
  { id: "ganesh", name: "Ganesh ji", hindi: "गणेश जी", img: "/img/p/lakshmi-ganesh-jodi.jpg", fit: "seated", note: "Seated murti" },
  { id: "hanuman", name: "Hanuman ji", hindi: "हनुमान जी", img: "/img/p/hanumat-makhmal-chola.jpg", fit: "standing", note: "Standing murti" },
  { id: "shiv", name: "Mahadev", hindi: "महादेव", img: "/img/p/mahadev-rudra-shringar.jpg", fit: "free", note: "Shivling shringar" },
];

export const CATEGORIES: { id: CategoryId; name: string; hindi: string; img: string; blurb: string }[] = [
  { id: "poshak", name: "Poshak", hindi: "पोशाक", img: "/img/p/gota-phool-poshak.jpg", blurb: "Designer, luxe, woollen, velvet and summer poshak, for every Thakurji" },
  { id: "ittar", name: "Ittar", hindi: "इत्र", img: "/img/p/gulab-ittar.jpg", blurb: "Alcohol-free temple ittar from Kannauj: gulab, chandan, mogra, kewda and khus" },
];

export const POSHAK_LINES: LineId[] = ["designer", "luxe", "woollen", "velvet", "summer"];
export const LINE_IMG: Partial<Record<LineId, string>> = { designer: "gota-phool-poshak", luxe: "yugal-rajsi-tissue-set", woollen: "yugal-shishir-oon-set", velvet: "devi-makhmal-poshak", summer: "yugal-grishma-cotton-set" };
export const LINES: Record<LineId, { name: string; en: string; hindi: string }> = {
  designer: { name: "Designer", en: "Everyday designer", hindi: "डिज़ाइनर" },
  luxe: { name: "Luxe", en: "The luxe edit", hindi: "लक्ज़" },
  woollen: { name: "Woollen", en: "Winter wool", hindi: "ऊनी" },
  velvet: { name: "Velvet", en: "Makhmal", hindi: "मखमल" },
  summer: { name: "Summer", en: "Cotton and mulmul", hindi: "ग्रीष्म" },
  ittar: { name: "Ittar", en: "Temple ittar from Kannauj", hindi: "इत्र" },
};

/* ---------- Sizing: idol height, base to head, crown excluded ---------- */
export interface SizeRow { size: string; min: number; max: number; market?: string; extra: string }
export const SIZE_TABLES: Record<Exclude<FitSystem, "free">, { title: string; short: string; measure: string; extraLabel: string; unit: "in" | "cm"; rows: SizeRow[] }> = {
  seated: {
    title: "Seated: Laddu Gopal, Ganesh ji",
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
    title: "Standing: Radha Krishna, Shri Krishna, Hanuman ji",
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
    title: "Devi: Mata Rani, Lakshmi ji",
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
const ALL: DeityId[] = ["laddu-gopal", "radha-krishna", "krishna", "devi", "ganesh", "hanuman"];

type Draft = Omit<Product, "images" | "care"> & { care?: string };
const mk = (p: Draft): Product => ({ ...p, images: [`/img/p/${p.slug}.jpg`], care: p.care ?? CARE_TEXTILE });

export const PRODUCTS: Product[] = [
  /* ---------- Poshak ---------- */
  mk({ slug: "gota-phool-poshak", name: "Gota Phool Poshak", hindi: "गोटा फूल पोशाक", tagline: "Marigold silk with hand-cut gota flowers and a pink border",
    category: "poshak", line: "designer", deities: ["laddu-gopal"], price: 990,
    colors: [{ name: "Genda", hex: "#E58A1F" }, { name: "Gulabi", hex: "#D2457A" }],
    fit: "seated", sizes: SEATED, fabric: "Art silk, cotton lining", work: "Hand-cut gota-patti flowers, contrast border",
    contents: ["Jama", "Pagdi with brooch", "Cotton lining"], karigar: K.gota, occasions: ["festive", "basant", "daily"], badge: "New",
    refIdol: "4″ Laddu Gopal", rating: 4.8, reviews: 52, story: "Each flower is cut from a strip of gota by hand and stitched petal by petal, so no two poshak are quite the same.", pairsWith: ["pagdi-kalangi-set", "moti-bansuri"] }),
  mk({ slug: "rajkumar-zardozi-poshak", name: "Rajkumar Zardozi Poshak", hindi: "राजकुमार ज़रदोज़ी पोशाक", tagline: "Ivory raw silk, dense with zardozi, pearls and blush stones",
    category: "poshak", line: "luxe", deities: ["laddu-gopal"], price: 3450,
    fit: "seated", sizes: SEATED, fabric: "Raw silk, mulmul lining", work: "Zardozi, seed pearls and stone work",
    contents: ["Jama", "Patka", "Pagdi with kalangi and peacock feather"], karigar: K.shyama, occasions: ["festive", "janmashtami", "diwali"], badge: "Festival edit",
    refIdol: "4″ Laddu Gopal", rating: 4.9, reviews: 38, story: "Nine days of zardozi on a frame in Vrindavan. The pearls are stitched, never glued, so the poshak can be offered again and again.", pairsWith: ["mor-pankh-kundan-mukut", "meenakari-swarna-bansuri"] }),
  mk({ slug: "makhmal-moti-poshak", name: "Makhmal Moti Poshak", hindi: "मखमल मोती पोशाक", tagline: "Emerald velvet edged in pearls, with a matching pagdi",
    category: "poshak", line: "velvet", deities: ["laddu-gopal"], price: 1650,
    colors: [{ name: "Panna", hex: "#1D5B3B" }, { name: "Sindoor", hex: "#9E1B22" }, { name: "Neelam", hex: "#1F3A6B" }],
    fit: "seated", sizes: SEATED, fabric: "Cotton velvet, mulmul inner layer", work: "Hand-set pearl rows, gold scalloped border",
    contents: ["Velvet jama", "Velvet pagdi", "Mulmul inner, so velvet never touches the murti"], karigar: K.shyama, occasions: ["winter", "festive"], badge: "Bestseller",
    refIdol: "4″ Laddu Gopal", rating: 4.8, reviews: 141, story: "Velvet holds warmth without weight. The mulmul inner layer keeps the pile off the murti's finish." }),
  mk({ slug: "kambal-oon-poshak", name: "Kambal Oon Poshak", hindi: "कम्बल ऊन पोशाक", tagline: "Hand-knitted jama, pom-pom topi and socks for cold mornings",
    category: "poshak", line: "woollen", deities: ["laddu-gopal"], price: 1290,
    colors: [{ name: "Haldi", hex: "#D9A62E" }, { name: "Gulabi", hex: "#C98A9B" }],
    fit: "seated", sizes: SEATED, fabric: "Soft acrylic-wool blend, cotton lining", work: "Hand-knitted cable, gold lurex hem",
    contents: ["Knitted jama", "Pom-pom topi", "Pair of socks"], karigar: K.oon, occasions: ["winter", "daily"], badge: "New",
    refIdol: "4″ Laddu Gopal", rating: 4.8, reviews: 64, care: CARE_WOOL, story: "Knitted to the seated shape, so the jama sits over the knees instead of riding up.", pairsWith: ["shishir-razai-set"] }),
  mk({ slug: "grishma-mulmul-jhabla", name: "Grishma Mulmul Jhabla", hindi: "ग्रीष्म मलमल झबला", tagline: "Mint mulmul with hand-block buti, for summer seva",
    category: "poshak", line: "summer", deities: ["laddu-gopal"], price: 650,
    fit: "seated", sizes: SEATED, fabric: "Pre-washed cotton mulmul", work: "Hand-block printed buti, white piping",
    contents: ["Sleeveless jhabla", "Cotton cap"], karigar: K.bagru, occasions: ["summer", "daily", "holi"], badge: "Bestseller",
    refIdol: "4″ Laddu Gopal", rating: 4.7, reviews: 233, story: "Natural dyes, stamped by hand in Bagru, washed twice before it ships so it is soft from the first day.", pairsWith: ["grishma-shayan-set", "moti-bansuri"] }),

  mk({ slug: "yugal-makhmal-set", name: "Yugal Makhmal Set", hindi: "युगल मखमल सेट", tagline: "Wine velvet with heavy zardozi, cut as one pair",
    category: "poshak", line: "velvet", deities: ["radha-krishna"], price: 3290,
    fit: "standing", sizes: STANDING, fabric: "Cotton velvet, net odhni, cotton lining", work: "Zardozi borders, hand-finished",
    contents: ["Krishna: jama, dhoti, pagdi", "Radha: lehenga, choli, odhni"], karigar: K.shyama, occasions: ["winter", "festive"], badge: "Bestseller",
    refIdol: "9″ Radha Krishna pair", rating: 4.8, reviews: 96, story: "Both pieces come from one bolt of velvet, so the colour of the pair always matches." }),
  mk({ slug: "yugal-rajsi-tissue-set", name: "Yugal Rajsi Tissue Set", hindi: "युगल राजसी टिशू सेट", tagline: "Champagne tissue silk with lilac and silver stones",
    category: "poshak", line: "luxe", deities: ["radha-krishna"], price: 5890,
    fit: "standing", sizes: STANDING, fabric: "Tissue silk, organza odhni", work: "Stone and silver zari embroidery",
    contents: ["Krishna: jama, dhoti, pagdi with kalangi", "Radha: lehenga, choli, odhni"], karigar: K.banaras, occasions: ["festive", "janmashtami", "diwali"], badge: "Festival edit",
    refIdol: "12″ Radha Krishna pair", rating: 4.9, reviews: 27, story: "Tissue is woven with real zari in the weft, which is why it glows under aarti light rather than shines." }),
  mk({ slug: "yugal-shishir-oon-set", name: "Yugal Shishir Oon Set", hindi: "युगल शिशिर ऊन सेट", tagline: "Bottle-green fine wool with gold tilla, for the pair",
    category: "poshak", line: "woollen", deities: ["radha-krishna"], price: 2450,
    fit: "standing", sizes: STANDING, fabric: "Fine wool, cotton lining", work: "Gold tilla embroidery",
    contents: ["Krishna: woollen jama, shawl, pagdi", "Radha: woollen lehenga, choli, odhni"], karigar: K.oon, occasions: ["winter"], badge: "New",
    refIdol: "9″ Radha Krishna pair", rating: 4.7, reviews: 41, care: CARE_WOOL, story: "Fine wool, so it drapes like silk and does not bulk at the shoulders." }),
  mk({ slug: "yugal-grishma-cotton-set", name: "Yugal Grishma Cotton Set", hindi: "युगल ग्रीष्म सूती सेट", tagline: "Peach Bagru block print, light enough for June",
    category: "poshak", line: "summer", deities: ["radha-krishna"], price: 1490,
    fit: "standing", sizes: STANDING, fabric: "Cotton cambric, cotton voile odhni", work: "Hand-block print in indigo",
    contents: ["Krishna: jama, dhoti, pagdi", "Radha: lehenga, choli, odhni"], karigar: K.bagru, occasions: ["summer", "holi", "teej"],
    refIdol: "9″ Radha Krishna pair", rating: 4.7, reviews: 58, story: "Printed with wooden blocks carved for us, in a motif small enough to read at nine inches." }),
  mk({ slug: "kishori-lehenga", name: "Kishori Lehenga", hindi: "किशोरी लहंगा", tagline: "Rani-pink silk lehenga with rows of gota, for Radha Rani",
    category: "poshak", line: "designer", deities: ["radha-krishna"], price: 1350,
    fit: "standing", sizes: STANDING, fabric: "Art silk, net odhni", work: "Gota-patti rows",
    contents: ["Lehenga", "Choli", "Odhni"], karigar: K.gota, occasions: ["festive", "teej"], badge: "New",
    refIdol: "9″ Radha Rani", rating: 4.8, reviews: 33, story: "For homes where Radha Rani sits on her own. The odhni is cut long so it falls past the shoulders." }),
  mk({ slug: "shyam-dhoti-patka", name: "Shyam Dhoti Patka", hindi: "श्याम धोती पटका", tagline: "Saffron dhoti and patka with a wide zari border",
    category: "poshak", line: "designer", deities: ["krishna"], price: 890,
    fit: "standing", sizes: STANDING, fabric: "Cotton silk", work: "Woven zari border",
    contents: ["Dhoti", "Patka", "Pagdi", "Pearl mala"], karigar: K.banaras, occasions: ["summer", "daily", "janmashtami"],
    refIdol: "12″ standing Krishna", rating: 4.6, reviews: 47, story: "Pre-pleated and stitched, so the dhoti sits right on a standing murti without pins." }),

  mk({ slug: "devi-banarasi-tissue-lehenga", name: "Devi Banarasi Tissue Lehenga", hindi: "देवी बनारसी टिशू लहंगा", tagline: "Bridal-red tissue with woven gold and a kundan border",
    category: "poshak", line: "luxe", deities: ["devi"], price: 4650,
    fit: "devi", sizes: DEVI, fabric: "Banarasi tissue silk", work: "Woven zari, kundan border",
    contents: ["Lehenga", "Choli", "Chunari"], karigar: K.banaras, occasions: ["navratri", "festive", "diwali"], badge: "Festival edit",
    refIdol: "12″ Mata Rani", rating: 4.9, reviews: 44, story: "Woven in Varanasi on a jacquard loom, then finished in Vrindavan with a hand-set kundan border." }),
  mk({ slug: "devi-makhmal-poshak", name: "Devi Makhmal Poshak", hindi: "देवी मखमल पोशाक", tagline: "Royal-blue velvet covered in gold zardozi",
    category: "poshak", line: "velvet", deities: ["devi"], price: 2190,
    fit: "devi", sizes: DEVI, fabric: "Cotton velvet, cotton lining", work: "Zardozi and scalloped border",
    contents: ["Lehenga", "Choli", "Chunari"], karigar: K.shyama, occasions: ["winter", "navratri"],
    refIdol: "9″ Mata Rani", rating: 4.8, reviews: 52, story: "The chunari is lighter velvet than the lehenga, so it drapes over the crown without slipping." }),
  mk({ slug: "devi-oon-lehenga", name: "Devi Oon Lehenga", hindi: "देवी ऊन लहंगा", tagline: "Maroon fine-wool lehenga with a woollen chunari",
    category: "poshak", line: "woollen", deities: ["devi"], price: 1590,
    fit: "devi", sizes: DEVI, fabric: "Fine wool, cotton lining", work: "Gold gota edging",
    contents: ["Lehenga", "Choli", "Woollen chunari"], karigar: K.oon, occasions: ["winter"], badge: "New",
    refIdol: "9″ Mata Rani", rating: 4.7, reviews: 29, care: CARE_WOOL, story: "Wool that is fine enough to gather into a lehenga, warm enough for a north Indian January." }),
  mk({ slug: "gota-lehenga-patka", name: "Gota Lehenga Patka", hindi: "गोटा लहंगा पटका", tagline: "Parrot-green everyday lehenga and patka in gota",
    category: "poshak", line: "designer", deities: ["devi"], price: 790,
    colors: [{ name: "Tota", hex: "#3E8A3A" }, { name: "Laal", hex: "#B3202A" }, { name: "Peela", hex: "#E0B12C" }],
    fit: "devi", sizes: DEVI, fabric: "Cotton silk", work: "Gota-patti lace",
    contents: ["Lehenga", "Patka chunari"], karigar: K.gota, occasions: ["daily", "navratri", "teej"], badge: "Bestseller",
    refIdol: "9″ Mata Rani", rating: 4.7, reviews: 188, story: "An everyday set, washable and quick to change, so Mata Rani can be dressed fresh each morning." }),
  mk({ slug: "devi-chanderi-lehenga", name: "Devi Chanderi Lehenga", hindi: "देवी चंदेरी लहंगा", tagline: "Powder-pink Chanderi with gold buti, light for summer",
    category: "poshak", line: "summer", deities: ["devi"], price: 1190,
    fit: "devi", sizes: DEVI, fabric: "Chanderi cotton silk", work: "Woven gold buti",
    contents: ["Lehenga", "Choli", "Chunari"], karigar: K.chanderi, occasions: ["summer", "daily"],
    refIdol: "9″ Mata Rani", rating: 4.7, reviews: 36, story: "Chanderi is woven so fine that the chunari stays sheer, which keeps the summer heat off the murti." }),

  mk({ slug: "lakshmi-ganesh-jodi", name: "Lakshmi Ganesh Jodi", hindi: "लक्ष्मी गणेश जोड़ी", tagline: "Crimson Banarasi for the Diwali pair, cut to match",
    category: "poshak", line: "luxe", deities: ["ganesh", "devi"], price: 2850,
    fit: "seated", sizes: ["4", "5", "6", "8", "10"], fabric: "Banarasi silk brocade", work: "Woven zari border",
    contents: ["Lakshmi ji: lehenga, choli, chunari", "Ganesh ji: dhoti, dupatta"], karigar: K.banaras, occasions: ["diwali", "festive"], badge: "Festival edit",
    refIdol: "6″ seated pair", rating: 4.9, reviews: 61, story: "Both pieces are cut from one length of brocade, so the pair on your Diwali chowki matches." }),
  mk({ slug: "hanumat-makhmal-chola", name: "Hanumat Makhmal Chola", hindi: "हनुमत मखमल चोला", tagline: "Red velvet chola with gold stars and a marigold patka",
    category: "poshak", line: "velvet", deities: ["hanuman"], price: 1450,
    fit: "standing", sizes: STANDING, fabric: "Cotton velvet", work: "Zari border, gold star buti",
    contents: ["Dhoti", "Shoulder cape", "Patka"], karigar: K.shyama, occasions: ["festive", "daily"],
    refIdol: "12″ standing Hanuman ji", rating: 4.8, reviews: 34, story: "Cut with room at the shoulder for the gada arm, so it can be offered without lifting the murti." }),
  mk({ slug: "mahadev-rudra-shringar", name: "Mahadev Rudra Shringar", hindi: "महादेव रुद्र श्रृंगार", tagline: "Velvet jalehari cover, chandra mukut and rudraksha",
    category: "poshak", line: "velvet", deities: ["shiv"], price: 1250,
    fit: "free", sizes: ["Free"], fabric: "Cotton velvet", work: "Silver zari border, silver-plated chandra",
    contents: ["Fitted jalehari cover", "Chandra mukut", "Rudraksha mala"], karigar: K.silver, occasions: ["shivratri", "daily"],
    refIdol: "Shivling 3–5″ with jalehari", rating: 4.7, reviews: 22, story: "The cover is elasticated at the back so it fits a jalehari without pinning." }),

  mk({ slug: "mandir-ek-rang-set", name: "Mandir Ek-Rang Set", hindi: "मंदिर एक-रंग सेट", tagline: "Every Thakurji in your mandir, dressed in one turquoise",
    category: "poshak", line: "designer", deities: ["laddu-gopal", "radha-krishna", "devi"], price: 3990,
    fit: "free", sizes: ["Free"], fabric: "Art silk, cotton lining", work: "Gota-patti trim",
    contents: ["Laddu Gopal poshak", "Radha Krishna pair set", "Mata Rani lehenga", "Sized to your murtis after you order"], karigar: K.gota, occasions: ["festive", "navratri", "diwali"], badge: "Made to order", madeToOrder: true,
    refIdol: "Send us each murti's height", rating: 4.9, reviews: 19, story: "Cut from one bolt so every piece in the mandir matches. We confirm each size on WhatsApp before cutting." }),
  mk({ slug: "oon-mandir-jodi", name: "Oon Mandir Jodi", hindi: "ऊन मंदिर जोड़ी", tagline: "Dusty-rose wool for Laddu Gopal and Radha Krishna together",
    category: "poshak", line: "woollen", deities: ["laddu-gopal", "radha-krishna"], price: 3250,
    fit: "free", sizes: ["Free"], fabric: "Fine wool, knitted borders", work: "Gold tilla flowers",
    contents: ["Laddu Gopal jama and topi", "Radha Krishna woollen set", "Sized to your murtis after you order"], karigar: K.oon, occasions: ["winter"], badge: "New", madeToOrder: true,
    refIdol: "Send us each murti's height", rating: 4.8, reviews: 12, care: CARE_WOOL, story: "One dye lot of wool for the whole mandir, so the winter set matches." }),


  /* ---------- Ittar ---------- */
  mk({ slug: "gulab-ittar", name: "Gulab Ittar", hindi: "गुलाब इत्र", tagline: "Rose ittar from Kannauj, in a cut-glass bottle",
    category: "ittar", line: "ittar", deities: ALL, price: 295,
    fit: "free", sizes: ["6 ml"], fabric: "Rose petals distilled into a sandalwood base", work: "Deg-bhapka, distilled in copper",
    contents: ["6 ml cut-glass bottle with dauber"], karigar: K.attar, occasions: ["daily", "festive"], badge: "Bestseller",
    refIdol: "6 ml", rating: 4.8, reviews: 84, care: CARE_ITTAR, story: "Alcohol-free and distilled the slow way, so it is fit to offer. A drop on the poshak at morning aarti." }),
  mk({ slug: "chandan-ittar", name: "Chandan Ittar", hindi: "चंदन इत्र", tagline: "Mysore sandalwood, warm and quiet",
    category: "ittar", line: "ittar", deities: ALL, price: 345,
    fit: "free", sizes: ["6 ml"], fabric: "Sandalwood oil", work: "Deg-bhapka, distilled in copper",
    contents: ["6 ml cut-glass bottle with dauber"], karigar: K.attar, occasions: ["daily", "winter"],
    refIdol: "6 ml", rating: 4.7, reviews: 52, care: CARE_ITTAR, story: "The base every Kannauj ittar is built on, and the one most mandirs keep for winter." }),
  mk({ slug: "mogra-ittar", name: "Mogra Ittar", hindi: "मोगरा इत्र", tagline: "Fresh jasmine for summer shringar",
    category: "ittar", line: "ittar", deities: ALL, price: 295,
    fit: "free", sizes: ["6 ml"], fabric: "Mogra buds distilled into a sandalwood base", work: "Deg-bhapka, distilled in copper",
    contents: ["6 ml cut-glass bottle with dauber"], karigar: K.attar, occasions: ["daily", "summer"], badge: "New",
    refIdol: "6 ml", rating: 4.8, reviews: 31, care: CARE_ITTAR, story: "Picked at dawn in the season of mogra, for the hot months when Thakurji wears mulmul." }),
  mk({ slug: "kewda-ittar", name: "Kewda Ittar", hindi: "केवड़ा इत्र", tagline: "Kewda flower, green and sweet",
    category: "ittar", line: "ittar", deities: ALL, price: 275,
    fit: "free", sizes: ["6 ml"], fabric: "Kewda flower distilled into a sandalwood base", work: "Deg-bhapka, distilled in copper",
    contents: ["6 ml cut-glass bottle with dauber"], karigar: K.attar, occasions: ["daily", "janmashtami"],
    refIdol: "6 ml", rating: 4.6, reviews: 27, care: CARE_ITTAR, story: "The scent of bhog kitchens and Janmashtami nights." }),
  mk({ slug: "khus-ittar", name: "Khus Ittar", hindi: "खस इत्र", tagline: "Vetiver root, cool and earthy",
    category: "ittar", line: "ittar", deities: ALL, price: 325,
    fit: "free", sizes: ["6 ml"], fabric: "Khus root distilled into a sandalwood base", work: "Deg-bhapka, distilled in copper",
    contents: ["6 ml cut-glass bottle with dauber"], karigar: K.attar, occasions: ["summer"],
    refIdol: "6 ml", rating: 4.7, reviews: 22, care: CARE_ITTAR, story: "The cooling ittar for Grishma seva, from May to the first rain." }),
  mk({ slug: "ittar-chaukdi-gift-set", name: "Ittar Chaukdi Gift Set", hindi: "इत्र चौकड़ी उपहार", tagline: "Gulab, chandan, mogra and kewda in a brocade box",
    category: "ittar", line: "ittar", deities: ALL, price: 1150,
    fit: "free", sizes: ["4 × 3 ml"], fabric: "Four ittars in a sandalwood base", work: "Brocade box with a cream silk lining",
    contents: ["4 cut-glass bottles of 3 ml", "Brocade gift box"], karigar: K.attar, occasions: ["festive", "diwali"], badge: "Festival edit",
    refIdol: "4 × 3 ml", rating: 4.9, reviews: 18, care: CARE_ITTAR, story: "Four ittars for four seasons of seva. Arrives gift-wrapped, with a handwritten card." }),
];


{ const have = new Set(PRODUCTS.map((p) => p.slug)); for (const p of PRODUCTS) if (p.pairsWith) p.pairsWith = p.pairsWith.filter((x) => have.has(x)); }
export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/* ---------- Collections ---------- */
export interface Collection { slug: string; title: string; hindi?: string; eyebrow: string; blurb: string; img: string; match: (p: Product) => boolean }
export const COLLECTIONS: Collection[] = [
  { slug: "all", title: "Everything", eyebrow: "The full range", blurb: "Every poshak we make, sized by idol height, and our temple ittar.", img: "/img/p/rajkumar-zardozi-poshak.jpg", match: () => true },
  { slug: "bestsellers", title: "Bestsellers", eyebrow: "Ordered again and again", blurb: "The pieces homes come back for, season after season.", img: "/img/p/makhmal-moti-poshak.jpg", match: (p) => p.badge === "Bestseller" },
  { slug: "new-in", title: "New in and bestsellers", eyebrow: "Just arrived", blurb: "This season's new pieces, and the ones homes order again and again.", img: "/img/p/kambal-oon-poshak.jpg", match: (p) => p.badge === "New" || p.badge === "Bestseller" },
  ...DEITIES.map<Collection>((d) => ({
    slug: d.id, title: d.name, hindi: d.hindi, eyebrow: "Shop by Thakurji", blurb: `Poshak and ittar for ${d.name}. ${d.note}.`, img: d.img,
    match: (p) => p.deities.includes(d.id),
  })),
  ...CATEGORIES.map<Collection>((c) => ({
    slug: c.id, title: c.name, hindi: c.hindi, eyebrow: "Shop by category", blurb: c.blurb + ".", img: c.img, match: (p) => p.category === c.id,
  })),
  ...POSHAK_LINES.map<Collection>((l) => ({
    slug: l, title: `${LINES[l].name} poshak`, hindi: LINES[l].hindi, eyebrow: LINES[l].en, blurb: `${LINES[l].name} dresses for every Thakurji.`,
    img: `/img/p/${LINE_IMG[l]}.jpg`, match: (p) => p.line === l && p.category === "poshak",
  })),
  { slug: "winter", title: "Winter wardrobe", hindi: "शिशिर", eyebrow: "Season", blurb: "Wool and velvet for the cold months. Order before the first frost.", img: "/img/p/kambal-oon-poshak.jpg", match: (p) => p.occasions.includes("winter") },
  { slug: "festive", title: "Festival edit", hindi: "उत्सव", eyebrow: "Festival edits", blurb: "Zari, tissue and festive ittar for the days that matter.", img: "/img/p/yugal-rajsi-tissue-set.jpg", match: (p) => p.occasions.includes("festive") },
  { slug: "nitya", title: "Daily seva", hindi: "नित्य", eyebrow: "Everyday", blurb: "Soft, washable, ready to offer the day it arrives.", img: "/img/p/grishma-mulmul-jhabla.jpg", match: (p) => p.occasions.includes("daily") },
  { slug: "basant", title: "Basant Panchami edit", hindi: "बसंत पंचमी", eyebrow: "Festival edit", blurb: "Yellows and marigolds for the first day of spring.", img: "/img/p/gota-phool-poshak.jpg", match: (p) => p.occasions.includes("basant") },
  { slug: "janmashtami", title: "Janmashtami", hindi: "जन्माष्टमी", eyebrow: "Festival edit", blurb: "The night of nights. The finest zardozi poshak, and kewda ittar.", img: "/img/p/rajkumar-zardozi-poshak.jpg", match: (p) => p.occasions.includes("janmashtami") },
  { slug: "holi", title: "Holi", hindi: "होली", eyebrow: "Festival edit", blurb: "Cotton and mulmul in colours that wash out.", img: "/img/p/yugal-grishma-cotton-set.jpg", match: (p) => p.occasions.includes("holi") || p.occasions.includes("summer") },
  { slug: "navratri", title: "Navratri", hindi: "नवरात्रि", eyebrow: "Festival edit", blurb: "Lehenga and chunri for Mata Rani.", img: "/img/p/devi-banarasi-tissue-lehenga.jpg", match: (p) => p.occasions.includes("navratri") },
  { slug: "shivratri", title: "Mahashivratri", hindi: "महाशिवरात्रि", eyebrow: "Festival edit", blurb: "Velvet poshak for Mahadev.", img: "/img/p/mahadev-rudra-shringar.jpg", match: (p) => p.occasions.includes("shivratri") },
  { slug: "teej", title: "Hariyali Teej", hindi: "तीज", eyebrow: "Festival edit", blurb: "Greens and gota patti.", img: "/img/p/gota-lehenga-patka.jpg", match: (p) => p.occasions.includes("teej") },
  { slug: "diwali", title: "Diwali", hindi: "दीपावली", eyebrow: "Festival edit", blurb: "Lakshmi Ganesh poshak, the year's finest work, and ittar to gift.", img: "/img/p/lakshmi-ganesh-jodi.jpg", match: (p) => p.occasions.includes("diwali") },
  { slug: "made-to-order", title: "Made to measure", eyebrow: "Couture", blurb: "Cut to your murtis, with a size check on WhatsApp before we start.", img: "/img/p/mandir-ek-rang-set.jpg", match: (p) => !!p.madeToOrder },
  { slug: "gifting", title: "Gifting", eyebrow: "For someone's Thakurji", blurb: "Pieces that arrive gift-wrapped, with a handwritten card and no prices inside.", img: "/img/p/ittar-chaukdi-gift-set.jpg", match: (p) => p.slug === "ittar-chaukdi-gift-set" || p.price >= 1100 },
];
export const collectionBySlug = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);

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
