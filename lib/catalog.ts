/* R2S2 catalogue: sample data for the prototype.
   Products, karigar workshops and reviews are illustrative; photos are Pexels (free licence). */

export type DeityId = "laddu-gopal" | "radha-krishna" | "krishna" | "devi" | "ganesh" | "hanuman" | "shiv";
export type CategoryId = "poshak" | "yugal" | "mukut" | "shringar" | "shayan" | "seva";
export type LineId = "nitya" | "utsav" | "ritu" | "shayan" | "shringar" | "devi" | "seva";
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
  { id: "laddu-gopal", name: "Laddu Gopal", hindi: "लड्डू गोपाल", img: "/img/lg-red-2.jpg", fit: "seated", note: "Bal Gopal, seated" },
  { id: "radha-krishna", name: "Radha Krishna", hindi: "राधा कृष्ण", img: "/img/rk-red.jpg", fit: "standing", note: "Yugal, standing pair" },
  { id: "krishna", name: "Shri Krishna", hindi: "श्री कृष्ण", img: "/img/kr-night-1.jpg", fit: "standing", note: "Standing, with bansuri" },
  { id: "devi", name: "Mata Rani", hindi: "माता रानी", img: "/img/dv-face.jpg", fit: "devi", note: "Durga, Lakshmi, Vaishno" },
  { id: "ganesh", name: "Ganesh ji", hindi: "गणेश जी", img: "/img/gn-gold.jpg", fit: "seated", note: "Seated murti" },
  { id: "hanuman", name: "Hanuman ji", hindi: "हनुमान जी", img: "/img/hn-1.jpg", fit: "standing", note: "Standing murti" },
  { id: "shiv", name: "Mahadev", hindi: "महादेव", img: "/img/sv-2.jpg", fit: "free", note: "Shivling shringar" },
];

export const CATEGORIES: { id: CategoryId; name: string; hindi: string; img: string; blurb: string }[] = [
  { id: "poshak", name: "Poshak", hindi: "पोशाक", img: "/img/lg-pitambar-1.jpg", blurb: "Daily, seasonal and festival dresses" },
  { id: "yugal", name: "Yugal sets", hindi: "युगल सेट", img: "/img/rk-blue.jpg", blurb: "Radha Rani and Shyam Sundar, dressed as one" },
  { id: "mukut", name: "Mukut", hindi: "मुकुट", img: "/img/kr-peacock.jpg", blurb: "Mor mukut, pagdi and crowns" },
  { id: "shringar", name: "Shringar", hindi: "श्रृंगार", img: "/img/jw-necklace.jpg", blurb: "Haar, mala, bansuri, solah shringar" },
  { id: "shayan", name: "Shayan", hindi: "शयन", img: "/img/tx-velvet.jpg", blurb: "Night suits, razai, gadda" },
  { id: "seva", name: "Seva", hindi: "सेवा", img: "/img/rk-swing.jpg", blurb: "Jhula, singhasan, vastra box" },
];

export const LINES: Record<LineId, { name: string; en: string; hindi: string }> = {
  nitya: { name: "Nitya", en: "Daily seva", hindi: "नित्य" },
  utsav: { name: "Utsav", en: "Festival couture", hindi: "उत्सव" },
  ritu: { name: "Ritu", en: "Seasonal", hindi: "ऋतु" },
  shayan: { name: "Shayan", en: "Night and rest", hindi: "शयन" },
  shringar: { name: "Shringar", en: "Mukut and adornment", hindi: "श्रृंगार" },
  devi: { name: "Devi", en: "For Mata Rani", hindi: "देवी" },
  seva: { name: "Seva", en: "Jhula, singhasan and care", hindi: "सेवा" },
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
  shyama: { workshop: "Shyama Kunj", lead: "Rukmini Devi", craft: "Velvet and mukaish", place: "Vrindavan, Uttar Pradesh", days: 9 },
  gota: { workshop: "Gota Ghar", lead: "Salim Bhai", craft: "Gota patti", place: "Jaipur, Rajasthan", days: 12 },
  banaras: { workshop: "Kashi Zari Co-op", lead: "Ramesh Maurya", craft: "Kadhua zari brocade", place: "Varanasi, Uttar Pradesh", days: 21 },
  mor: { workshop: "Mor Shilp", lead: "Gopal Soni", craft: "Kundan and peacock feather", place: "Mathura, Uttar Pradesh", days: 6 },
  chikan: { workshop: "Chikan Circle", lead: "Nasreen Begum", craft: "Chikankari on mulmul", place: "Lucknow, Uttar Pradesh", days: 14 },
  kolkata: { workshop: "Dak-Saaj Studio", lead: "Tapas Pal", craft: "Shola and zari", place: "Kolkata, West Bengal", days: 15 },
  sheesham: { workshop: "Saharanpur Kaarkhana", lead: "Iqbal Ahmed", craft: "Sheesham carving", place: "Saharanpur, Uttar Pradesh", days: 18 },
  makrana: { workshop: "Makrana Stone Guild", lead: "Bhanwar Lal", craft: "Marble inlay", place: "Makrana, Rajasthan", days: 25 },
  silver: { workshop: "Chandi Gali", lead: "Mohan Verma", craft: "925 silver, hand-chased", place: "Mathura, Uttar Pradesh", days: 10 },
} satisfies Record<string, Karigar>;

const CARE_TEXTILE = "Dry clean or hand-rinse in cold water. Dry in shade. Store folded in the cotton vastra pouch, away from incense smoke.";
const CARE_METAL = "Wipe with a soft dry cloth after seva. Keep away from water, perfume and sindoor. Store in the box with the silica sachet.";

export const PRODUCTS: Product[] = [
  {
    slug: "shishir-velvet-poshak", name: "Shishir Velvet Poshak", hindi: "शिशिर वेलवेट पोशाक",
    tagline: "Wool-lined velvet jama, topi and shawl for winter mornings",
    category: "poshak", line: "ritu", deities: ["laddu-gopal"], price: 1450,
    images: ["/img/lg-red-1.jpg", "/img/lg-red-3.jpg", "/img/lg-red-2.jpg", "/img/tx-velvet.jpg"],
    colors: [{ name: "Sindoor", hex: "#9E1B22" }, { name: "Neelam", hex: "#1F3A6B" }, { name: "Mehendi", hex: "#4A5B2A" }],
    fit: "seated", sizes: SEATED, fabric: "Cotton velvet, wool-felt lining, mulmul inner layer", work: "Hand-set mukaish and zardozi border",
    contents: ["Jama with wool-felt lining", "Matching topi", "Shawl", "Mulmul inner, so velvet never touches the murti"],
    karigar: K.shyama, occasions: ["winter", "daily"], badge: "New", refIdol: "4″ Laddu Gopal", rating: 4.8, reviews: 126,
    care: CARE_TEXTILE, story: "Cut a little roomier at the arms so the shawl sits without pulling. The topi is lined in the same felt, because winter seva starts before sunrise.",
    pairsWith: ["mor-mukut-kundan", "shayan-razai-gadda", "vaijayanti-moti-mala"],
  },
  {
    slug: "pitambar-zari-poshak", name: "Pitambar Zari Poshak", hindi: "पीताम्बर ज़री पोशाक",
    tagline: "Banarasi kadhua zari in Krishna's own yellow",
    category: "poshak", line: "utsav", deities: ["laddu-gopal"], price: 2250,
    images: ["/img/lg-pitambar-1.jpg", "/img/lg-pitambar-3.jpg", "/img/lg-pitambar-2.jpg", "/img/tx-zari.jpg"],
    colors: [{ name: "Pitambar", hex: "#D4A017" }, { name: "Kesari", hex: "#D9701E" }],
    fit: "seated", sizes: SEATED, fabric: "Pure silk brocade, cotton lining", work: "Kadhua zari woven on a handloom, hand-finished edges",
    contents: ["Jama", "Patka (sash)", "Pagdi with kalangi", "Cotton lining"],
    karigar: K.banaras, occasions: ["festive", "janmashtami", "basant"], badge: "Festival edit", refIdol: "4″ Laddu Gopal", rating: 4.9, reviews: 88,
    care: CARE_TEXTILE, story: "Each brocade length is woven for us on a single loom in Varanasi, then cut so the zari motif lands at the centre of the chest, not at a seam.",
    pairsWith: ["yugal-mukut-swarna", "kanthi-haar-kundan", "bansuri-shringar-set"],
  },
  {
    slug: "saptahik-nitya-set", name: "Saptahik Nitya Set", hindi: "साप्ताहिक नित्य सेट",
    tagline: "Seven soft mulmul poshak, one for each day of the week",
    category: "poshak", line: "nitya", deities: ["laddu-gopal", "ganesh"], price: 1290,
    images: ["/img/lg-teal.jpg", "/img/tx-chikan.jpg", "/img/tx-pink-silk.jpg", "/img/tx-green-satin.jpg"],
    fit: "seated", sizes: SEATED, fabric: "Pre-washed cotton mulmul", work: "Chikankari yoke, hand gota trim",
    contents: ["7 poshak with matching pagdi", "Weekday colour card (a suggestion, never a rule)", "Cotton vastra pouch"],
    karigar: K.chikan, occasions: ["daily", "summer"], badge: "Bestseller", refIdol: "4″ Laddu Gopal", rating: 4.7, reviews: 412,
    care: CARE_TEXTILE, story: "Pre-washed so it is ready to offer the day it arrives. Breathable mulmul for daily seva, with a seam allowance you can let out as you add layers in winter.",
    pairsWith: ["vaijayanti-moti-mala", "shayan-razai-gadda"],
  },
  {
    slug: "neelambar-mukaish-poshak", name: "Neelambar Mukaish Poshak", hindi: "नीलाम्बर मुकैश पोशाक",
    tagline: "Midnight blue with hand-hammered mukaish, made for aarti light",
    category: "poshak", line: "utsav", deities: ["krishna", "radha-krishna"], price: 1950,
    images: ["/img/kr-night-1.jpg", "/img/kr-night-2.jpg", "/img/tx-sequin.jpg"],
    colors: [{ name: "Neelambar", hex: "#1D2C5E" }, { name: "Gulabi", hex: "#C2477A" }],
    fit: "standing", sizes: STANDING, fabric: "Silk georgette, cotton lining", work: "Hand-hammered mukaish, sequin and zari",
    contents: ["Angrakha jama", "Dhoti", "Patka", "Pagdi"],
    karigar: K.shyama, occasions: ["festive", "janmashtami"], badge: "Festival edit", refIdol: "12″ standing Krishna", rating: 4.8, reviews: 64,
    care: CARE_TEXTILE, story: "Mukaish is flattened by hand into the cloth, so it catches diya light without the weight of metal sequins.",
    pairsWith: ["mor-mukut-kundan", "bansuri-shringar-set"],
  },
  {
    slug: "rajsi-angrakha", name: "Rajsi Angrakha", hindi: "राजसी अंगरखा",
    tagline: "A court angrakha in ivory and peacock blue",
    category: "poshak", line: "utsav", deities: ["krishna", "radha-krishna"], price: 2450,
    images: ["/img/kr-blue-standing.jpg", "/img/tx-net.jpg", "/img/tx-sequin-net.jpg"],
    colors: [{ name: "Mor neela", hex: "#1C5D8C" }, { name: "Chandan", hex: "#E9DCC2" }],
    fit: "standing", sizes: STANDING, fabric: "Silk-cotton chanderi, net overlay", work: "Zardozi and resham embroidery",
    contents: ["Angrakha", "Churidar", "Dupatta", "Pagdi with sarpech"],
    karigar: K.gota, occasions: ["festive", "diwali"], madeToOrder: true, badge: "Made to order", refIdol: "12″ standing Krishna", rating: 4.9, reviews: 31,
    care: CARE_TEXTILE, story: "Made to your murti's measurements. We send a photo of the toile before the final embroidery starts.",
    pairsWith: ["kanthi-haar-kundan", "mor-mukut-kundan"],
  },
  {
    slug: "shyam-pitambari-jama", name: "Shyam Pitambari Jama", hindi: "श्याम पीताम्बरी जामा",
    tagline: "Haldi-yellow jama with a violet pagdi, for Shyam Sundar",
    category: "poshak", line: "utsav", deities: ["krishna"], price: 1650,
    images: ["/img/kr-shyam-yellow.jpg", "/img/tx-silk-purple.jpg"],
    colors: [{ name: "Haldi", hex: "#E2B33B" }],
    fit: "standing", sizes: STANDING, fabric: "Silk satin, cotton lining", work: "Gota and kinari borders",
    contents: ["Jama", "Pagdi", "Patka"],
    karigar: K.gota, occasions: ["basant", "festive"], refIdol: "10″ standing Krishna", rating: 4.7, reviews: 52,
    care: CARE_TEXTILE, story: "Basant colours, cut long so the hem falls to the lotus base.",
  },
  {
    slug: "rajbhog-brocade-poshak", name: "Rajbhog Brocade Poshak", hindi: "राजभोग ब्रोकेड पोशाक",
    tagline: "Royal blue brocade with a gold-edged dupatta",
    category: "poshak", line: "utsav", deities: ["krishna"], price: 1750,
    images: ["/img/kr-flute-dark.jpg", "/img/tx-brocade.jpg"],
    colors: [{ name: "Shahi neela", hex: "#24407A" }],
    fit: "standing", sizes: STANDING, fabric: "Silk brocade", work: "Woven zari, hand-rolled hem",
    contents: ["Jama", "Dupatta", "Kamarbandh"],
    karigar: K.banaras, occasions: ["festive", "diwali"], refIdol: "10″ standing Krishna", rating: 4.6, reviews: 40,
    care: CARE_TEXTILE, story: "Woven on the same looms as our Pitambar, in the deep blue of evening shringar.",
  },
  {
    slug: "phool-bangla-poshak", name: "Phool Bangla Poshak", hindi: "फूल बंगला पोशाक",
    tagline: "Rose and leaf appliqué for the Phool Bangla season",
    category: "poshak", line: "ritu", deities: ["krishna", "radha-krishna"], price: 1350,
    images: ["/img/kr-floral-2.jpg", "/img/kr-pink-flute.jpg", "/img/kr-floral-1.jpg"],
    colors: [{ name: "Gulab", hex: "#D45C86" }, { name: "Motia", hex: "#F1EAD8" }],
    fit: "standing", sizes: STANDING, fabric: "Cotton mulmul", work: "Fabric flower appliqué, hand-stitched",
    contents: ["Jama", "Floral pagdi", "Matching mala"],
    karigar: K.chikan, occasions: ["holi", "summer"], badge: "New", refIdol: "12″ standing Krishna", rating: 4.8, reviews: 23,
    care: CARE_TEXTILE, story: "Breathable mulmul for the heat, with flowers that do not wilt by evening aarti.",
  },
  {
    slug: "yugal-kumkum-set", name: "Yugal Kumkum Set", hindi: "युगल कुमकुम सेट",
    tagline: "Radha Rani and Shyam Sundar in matching kumkum silk",
    category: "yugal", line: "utsav", deities: ["radha-krishna"], price: 4800,
    images: ["/img/rk-red.jpg", "/img/rk-grey.jpg", "/img/tx-red-silk.jpg"],
    colors: [{ name: "Kumkum", hex: "#A3202E" }, { name: "Kesari", hex: "#D9701E" }],
    fit: "standing", sizes: STANDING, fabric: "Pure silk, cotton lining", work: "Gota patti and zari",
    contents: ["Shyam Sundar: jama, dhoti, patka, pagdi", "Radha Rani: lehenga, choli, odhni", "Krishna-only and gaddi options on request"],
    karigar: K.gota, occasions: ["festive", "diwali"], badge: "Bestseller", refIdol: "12″ Radha Krishna pair", rating: 4.9, reviews: 143,
    care: CARE_TEXTILE, story: "Cut from one bolt, so both outfits match exactly. For Radhavallabh homes we make a Krishna-only set with a matching gaddi cloth.",
    pairsWith: ["yugal-mukut-swarna", "kanthi-haar-kundan"],
  },
  {
    slug: "yugal-neelambari-set", name: "Yugal Neelambari Set", hindi: "युगल नीलाम्बरी सेट",
    tagline: "Sky-blue lehenga and jama with silver zari",
    category: "yugal", line: "utsav", deities: ["radha-krishna"], price: 5200,
    images: ["/img/rk-blue.jpg", "/img/rk-shrine.jpg"],
    colors: [{ name: "Aasmani", hex: "#5E8FC7" }],
    fit: "standing", sizes: STANDING, fabric: "Silk organza over satin", work: "Silver zari and pearl",
    contents: ["Shyam Sundar: jama, patka, pagdi", "Radha Rani: lehenga, choli, odhni"],
    karigar: K.shyama, occasions: ["festive", "janmashtami"], madeToOrder: true, badge: "Made to order", refIdol: "15″ Radha Krishna pair", rating: 4.9, reviews: 37,
    care: CARE_TEXTILE, story: "Made to measure for your pair. Our tailor checks the photo you send before cutting.",
  },
  {
    slug: "yugal-haryali-teej-set", name: "Yugal Haryali Teej Set", hindi: "युगल हरियाली तीज सेट",
    tagline: "Leaf-green leheriya for Sawan and the jhulan swing",
    category: "yugal", line: "ritu", deities: ["radha-krishna"], price: 3900,
    images: ["/img/rk-green-1.jpg", "/img/rk-green-2.jpg", "/img/tx-green-brocade.jpg"],
    colors: [{ name: "Haryali", hex: "#3E7D3A" }],
    fit: "standing", sizes: STANDING, fabric: "Leheriya-dyed georgette", work: "Gota patti",
    contents: ["Shyam Sundar: jama, pagdi", "Radha Rani: lehenga, odhni"],
    karigar: K.gota, occasions: ["teej", "summer"], refIdol: "12″ Radha Krishna pair", rating: 4.7, reviews: 58,
    care: CARE_TEXTILE, story: "Tie-dyed by hand in Jaipur in the weeks before Sawan.",
  },
  {
    slug: "yugal-shwet-chandan-set", name: "Yugal Shwet Chandan Set", hindi: "युगल श्वेत चंदन सेट",
    tagline: "White chikankari for Chandan Yatra and the hottest months",
    category: "yugal", line: "ritu", deities: ["radha-krishna"], price: 4200,
    images: ["/img/rk-white.jpg", "/img/rk-temple.jpg", "/img/tx-chikan.jpg"],
    colors: [{ name: "Shwet", hex: "#F3EEE4" }],
    fit: "standing", sizes: STANDING, fabric: "Cotton mulmul", work: "Lucknowi chikankari",
    contents: ["Shyam Sundar: angrakha, dhoti", "Radha Rani: lehenga, odhni"],
    karigar: K.chikan, occasions: ["summer"], refIdol: "12″ Radha Krishna pair", rating: 4.8, reviews: 46,
    care: CARE_TEXTILE, story: "The coolest thing we make: single-layer mulmul with shadow-work chikan.",
  },
  {
    slug: "yugal-swarna-utsav-set", name: "Yugal Swarna Utsav Set", hindi: "युगल स्वर्ण उत्सव सेट",
    tagline: "Gold tissue for Diwali and Annakut",
    category: "yugal", line: "utsav", deities: ["radha-krishna"], price: 5900,
    images: ["/img/rk-gold.jpg", "/img/tx-zari.jpg"],
    colors: [{ name: "Swarna", hex: "#C99632" }],
    fit: "standing", sizes: STANDING, fabric: "Tissue silk", work: "Zardozi and kundan",
    contents: ["Shyam Sundar: jama, patka, pagdi", "Radha Rani: lehenga, choli, odhni", "Gift box"],
    karigar: K.banaras, occasions: ["diwali", "festive"], badge: "Limited", refIdol: "15″ Radha Krishna pair", rating: 5, reviews: 19,
    care: CARE_TEXTILE, story: "A limited run of 108 sets each Diwali.",
  },
  {
    slug: "mata-rani-banarasi-lehenga", name: "Mata Rani Banarasi Lehenga", hindi: "माता रानी बनारसी लहंगा",
    tagline: "Lehenga, choli and chunari in Banarasi red",
    category: "poshak", line: "devi", deities: ["devi"], price: 2450,
    images: ["/img/dv-1.jpg", "/img/dv-red.jpg", "/img/tx-red-silk.jpg"],
    colors: [{ name: "Laal", hex: "#B0192B" }, { name: "Rani", hex: "#B5245F" }],
    fit: "devi", sizes: DEVI, fabric: "Banarasi silk, cotton lining", work: "Zari border, gota chunari",
    contents: ["Lehenga", "Choli", "Chunari with gota", "Kamarbandh"],
    karigar: K.kolkata, occasions: ["navratri", "festive"], badge: "Festival edit", refIdol: "12″ Mata Rani", rating: 4.8, reviews: 97,
    care: CARE_TEXTILE, story: "The chunari is long enough to cover the head and fall to the knee, as Mata Rani is dressed in temples.",
    pairsWith: ["devi-solah-shringar"],
  },
  {
    slug: "navratri-gota-chunari", name: "Navratri Gota Chunari", hindi: "नवरात्रि गोटा चुनरी",
    tagline: "Nine days, one chunari: red with gold gota",
    category: "poshak", line: "devi", deities: ["devi"], price: 690,
    images: ["/img/dv-2.jpg", "/img/dv-3.jpg"],
    colors: [{ name: "Laal", hex: "#B0192B" }],
    fit: "devi", sizes: DEVI, fabric: "Georgette", work: "Gota lace",
    contents: ["Chunari", "Matching gota lace for the asan"],
    karigar: K.gota, occasions: ["navratri"], refIdol: "12″ Mata Rani", rating: 4.6, reviews: 211,
    care: CARE_TEXTILE, story: "Our most-ordered piece every Navratri.",
  },
  {
    slug: "devi-solah-shringar", name: "Devi Solah Shringar Set", hindi: "देवी सोलह श्रृंगार",
    tagline: "Sixteen adornments in kundan and red stone",
    category: "shringar", line: "devi", deities: ["devi"], price: 3100,
    images: ["/img/jw-red.jpg", "/img/dv-face.jpg"],
    fit: "devi", sizes: DEVI, fabric: "Brass, gold plated", work: "Kundan setting",
    contents: ["Mang tikka", "Nath", "Haar", "Jhumka", "Bangles", "Payal", "and 10 more"],
    karigar: K.mor, occasions: ["navratri", "festive"], refIdol: "12″ Mata Rani", rating: 4.7, reviews: 44,
    care: CARE_METAL, story: "Plating and stones are listed piece by piece in the box, so you know what is gold-plated brass and what is not.",
  },
  {
    slug: "ganpati-pitambar-dhoti", name: "Ganpati Pitambar Dhoti", hindi: "गणपति पीताम्बर धोती",
    tagline: "Silk dhoti and dupatta in festival yellow",
    category: "poshak", line: "utsav", deities: ["ganesh"], price: 1150,
    images: ["/img/gn-gold.jpg", "/img/gn-white.jpg"],
    colors: [{ name: "Pitambar", hex: "#D4A017" }, { name: "Sindoori", hex: "#D2522A" }],
    fit: "seated", sizes: SEATED, fabric: "Silk satin", work: "Zari border",
    contents: ["Dhoti", "Dupatta", "Janeu"],
    karigar: K.banaras, occasions: ["festive"], refIdol: "6″ seated Ganesh ji", rating: 4.7, reviews: 72,
    care: CARE_TEXTILE, story: "Cut wider at the belly so it drapes cleanly on a seated murti.",
  },
  {
    slug: "modak-pagdi-mala-set", name: "Modak Pagdi and Mala", hindi: "मोदक पगड़ी और माला",
    tagline: "Marigold mala and a small pagdi for Ganesh ji",
    category: "shringar", line: "shringar", deities: ["ganesh"], price: 780,
    images: ["/img/gn-garland.jpg", "/img/gn-pink.jpg", "/img/mg-3.jpg"],
    fit: "seated", sizes: SEATED, fabric: "Silk pagdi, fabric marigold", work: "Hand-made flowers",
    contents: ["Pagdi", "Marigold mala", "Durva bunch"],
    karigar: K.gota, occasions: ["festive"], refIdol: "6″ seated Ganesh ji", rating: 4.5, reviews: 33,
    care: CARE_TEXTILE, story: "Fabric marigolds that keep their colour all ten days of Ganeshotsav.",
  },
  {
    slug: "hanumat-sindoori-chola", name: "Hanumat Sindoori Chola", hindi: "हनुमत सिंदूरी चोला",
    tagline: "Sindoori chola with a gold-edged langot",
    category: "poshak", line: "nitya", deities: ["hanuman"], price: 950,
    images: ["/img/hn-1.jpg", "/img/hn-2.jpg"],
    colors: [{ name: "Sindoori", hex: "#D2522A" }],
    fit: "standing", sizes: STANDING, fabric: "Silk satin", work: "Zari edge",
    contents: ["Chola", "Langot", "Mukut cloth"],
    karigar: K.shyama, occasions: ["daily", "festive"], refIdol: "10″ standing Hanuman ji", rating: 4.6, reviews: 59,
    care: CARE_TEXTILE, story: "For Tuesday and Saturday seva.",
  },
  {
    slug: "mahadev-shringar-kit", name: "Mahadev Shringar Kit", hindi: "महादेव श्रृंगार किट",
    tagline: "Rudraksha, silver bel-patra and a tripund stencil",
    category: "shringar", line: "shringar", deities: ["shiv"], price: 1450,
    images: ["/img/sv-2.jpg", "/img/sv-1.jpg"],
    fit: "free", sizes: ["Free"], fabric: "Rudraksha, 925 silver", work: "Hand-strung",
    contents: ["Rudraksha mala", "Silver bel-patra", "Tripund stencil", "Chandan"],
    karigar: K.silver, occasions: ["shivratri"], badge: "New", refIdol: "Shivling, 4″ base", rating: 4.8, reviews: 21,
    care: CARE_METAL, story: "The bel-patra is hallmarked 925 silver.",
  },
  {
    slug: "mor-mukut-kundan", name: "Mor Mukut, Kundan", hindi: "मोर मुकुट कुंदन",
    tagline: "Peacock feather crown set in kundan and pearl",
    category: "mukut", line: "shringar", deities: ["laddu-gopal", "krishna"], price: 1250,
    images: ["/img/kr-peacock.jpg", "/img/pk-3.jpg", "/img/pk-1.jpg"],
    fit: "mukut", sizes: MUKUT, fabric: "Gold-plated brass, natural peacock feather", work: "Kundan and pearl",
    contents: ["Mukut", "Spare feather", "Soft pouch"],
    karigar: K.mor, occasions: ["festive", "janmashtami", "daily"], badge: "Bestseller", refIdol: "4″ Laddu Gopal", rating: 4.8, reviews: 301,
    care: CARE_METAL, story: "Feathers are naturally shed and collected, never plucked.",
  },
  {
    slug: "yugal-mukut-swarna", name: "Yugal Mukut Pair, Swarna", hindi: "युगल मुकुट स्वर्ण",
    tagline: "Matching crowns for Radha Rani and Shyam Sundar",
    category: "mukut", line: "shringar", deities: ["radha-krishna", "laddu-gopal"], price: 2950,
    images: ["/img/rk-crowns.jpg", "/img/lg-pitambar-4.jpg"],
    fit: "mukut", sizes: MUKUT, fabric: "Gold-plated brass", work: "Stone and meenakari",
    contents: ["Krishna mukut", "Radha mukut", "Box"],
    karigar: K.mor, occasions: ["festive", "diwali"], refIdol: "12″ Radha Krishna pair", rating: 4.7, reviews: 49,
    care: CARE_METAL, story: "Sized as a pair, so Radha Rani's crown always sits a touch lower.",
  },
  {
    slug: "chandi-mor-mukut", name: "Chandi Mor Mukut, 925", hindi: "चांदी मोर मुकुट",
    tagline: "Hallmarked silver crown with gold vermeil feathers",
    category: "mukut", line: "shringar", deities: ["laddu-gopal", "krishna"], price: 6400,
    images: ["/img/jw-gold.jpg", "/img/pk-2.jpg"],
    fit: "mukut", sizes: MUKUT, fabric: "925 silver, gold vermeil", work: "Hand-chased",
    contents: ["Mukut", "BIS hallmark certificate", "Velvet box"],
    karigar: K.silver, occasions: ["festive", "janmashtami"], madeToOrder: true, badge: "Made to order", refIdol: "4″ Laddu Gopal", rating: 5, reviews: 12,
    care: CARE_METAL, story: "An heirloom piece. The hallmark number is engraved inside the band.",
  },
  {
    slug: "kanthi-haar-kundan", name: "Kanthi Haar, Temple Kundan", hindi: "कंठी हार",
    tagline: "Layered temple necklace with ruby-red stones",
    category: "shringar", line: "shringar", deities: ["laddu-gopal", "krishna", "radha-krishna", "devi"], price: 1100,
    images: ["/img/jw-necklace.jpg", "/img/jw-red.jpg"],
    fit: "free", sizes: ["Free"], fabric: "Gold-plated brass", work: "Kundan",
    contents: ["Haar with adjustable dori"],
    karigar: K.mor, occasions: ["festive"], refIdol: "Adjustable 2–12″", rating: 4.6, reviews: 84,
    care: CARE_METAL, story: "Adjustable dori, so one haar moves between your murtis.",
  },
  {
    slug: "vaijayanti-moti-mala", name: "Vaijayanti and Moti Mala", hindi: "वैजयंती मोती माला",
    tagline: "Vaijayanti seeds and freshwater pearls, hand-knotted",
    category: "shringar", line: "shringar", deities: ["laddu-gopal", "krishna", "radha-krishna"], price: 480,
    images: ["/img/jw-pearl.jpg", "/img/mg-2.jpg"],
    fit: "free", sizes: ["Free"], fabric: "Vaijayanti seed, freshwater pearl, silk thread", work: "Hand-knotted",
    contents: ["2 malas"],
    karigar: K.mor, occasions: ["daily"], refIdol: "Adjustable 2–12″", rating: 4.7, reviews: 156,
    care: CARE_METAL, story: "Knotted between every bead, so a broken thread never scatters the mala.",
  },
  {
    slug: "bansuri-shringar-set", name: "Bansuri Shringar Set", hindi: "बांसुरी श्रृंगार सेट",
    tagline: "Bansuri, kamarbandh and baajuband in antique gold",
    category: "shringar", line: "shringar", deities: ["laddu-gopal", "krishna"], price: 650,
    images: ["/img/kr-brass.jpg", "/img/jw-gold.jpg"],
    fit: "seated", sizes: SEATED, fabric: "Brass, antique gold finish", work: "Hand-chased",
    contents: ["Bansuri", "Kamarbandh", "Pair of baajuband"],
    karigar: K.mor, occasions: ["daily", "janmashtami"], refIdol: "4″ Laddu Gopal", rating: 4.6, reviews: 97,
    care: CARE_METAL, story: "Sized to sit in the hand of a seated Laddu Gopal.",
  },
  {
    slug: "shayan-razai-gadda", name: "Shayan Razai and Gadda", hindi: "शयन रज़ाई गद्दा",
    tagline: "Velvet razai, cotton gadda and pillow for winter nights",
    category: "shayan", line: "shayan", deities: ["laddu-gopal", "ganesh"], price: 1350,
    images: ["/img/tx-velvet.jpg", "/img/tx-silk-purple.jpg", "/img/tx-red-satin.jpg"],
    colors: [{ name: "Raat neela", hex: "#1B2440" }, { name: "Kumkum", hex: "#8E1C2B" }],
    fit: "seated", sizes: SEATED, fabric: "Cotton velvet, cotton fill", work: "Hand-quilted",
    contents: ["Razai", "Gadda", "Takiya", "Night suit"],
    karigar: K.shyama, occasions: ["winter"], badge: "New", refIdol: "4″ Laddu Gopal", rating: 4.9, reviews: 77,
    care: "Air in sunlight weekly. Hand-rinse the night suit; spot-clean the razai.",
    story: "Quilted by hand with fresh cotton, the way razais are made in Vrindavan homes.",
  },
  {
    slug: "phool-jhula-sheesham", name: "Phool Jhula, Sheesham", hindi: "फूल झूला",
    tagline: "Carved sheesham swing for Jhulan Yatra",
    category: "seva", line: "seva", deities: ["laddu-gopal", "radha-krishna"], price: 4500,
    images: ["/img/rk-swing.jpg", "/img/mg-4.jpg"],
    fit: "seated", sizes: ["3", "4", "5", "6", "8"], fabric: "Sheesham wood, brass chains", work: "Hand-carved",
    contents: ["Jhula", "Brass chains", "Flower garland hooks"],
    karigar: K.sheesham, occasions: ["teej", "janmashtami"], madeToOrder: true, badge: "Made to order", refIdol: "4″ Laddu Gopal", rating: 4.8, reviews: 26,
    care: "Wipe with a dry cloth. Oil the wood once a year.", story: "Carved to order. Tell us the size of your Thakurji and we scale the seat.",
  },
  {
    slug: "makrana-singhasan", name: "Makrana Marble Singhasan", hindi: "मकराना संगमरमर सिंहासन",
    tagline: "White Makrana marble with inlaid lotus",
    category: "seva", line: "seva", deities: ["laddu-gopal", "ganesh", "devi"], price: 7800,
    images: ["/img/tm-marble.jpg", "/img/tm-om.jpg"],
    fit: "seated", sizes: ["4", "5", "6", "8", "10"], fabric: "Makrana marble", work: "Pietra dura inlay",
    contents: ["Singhasan", "Gaddi cushion"],
    karigar: K.makrana, occasions: ["festive"], madeToOrder: true, badge: "Made to order", refIdol: "6″ seated murti", rating: 4.9, reviews: 14,
    care: "Wipe with a damp cloth. Avoid acids, including lemon and vinegar.", story: "From the quarries that gave the Taj its stone.",
  },
  {
    slug: "vastra-box", name: "Vastra Box", hindi: "वस्त्र पेटी",
    tagline: "A brocade-lined trunk for Thakurji's wardrobe",
    category: "seva", line: "seva", deities: ["laddu-gopal", "radha-krishna", "krishna", "devi", "ganesh", "hanuman"], price: 1650,
    images: ["/img/tx-brocade.jpg", "/img/tx-elephant.jpg"],
    fit: "free", sizes: ["Free"], fabric: "Mango wood, brocade lining", work: "Hand-painted lid",
    contents: ["Trunk", "7 cotton pouches", "Neem-leaf sachets"],
    karigar: K.sheesham, occasions: ["daily"], refIdol: "Holds 20+ poshak", rating: 4.7, reviews: 63,
    care: "Replace the neem sachets each season.", story: "Divine names are never printed on our packaging. The box is made to be kept.",
  },
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/* ---------- Collections ---------- */
export interface Collection { slug: string; title: string; hindi?: string; eyebrow: string; blurb: string; img: string; match: (p: Product) => boolean }
export const COLLECTIONS: Collection[] = [
  { slug: "all", title: "Everything", eyebrow: "The full wardrobe", blurb: "Every poshak, mukut and seva piece we make, sized by idol height.", img: "/img/lg-pitambar-2.jpg", match: () => true },
  ...DEITIES.map<Collection>((d) => ({
    slug: d.id, title: d.name, hindi: d.hindi, eyebrow: "Shop by Thakurji", blurb: `Poshak, mukut and shringar for ${d.name}. ${d.note}.`, img: d.img,
    match: (p) => p.deities.includes(d.id),
  })),
  ...CATEGORIES.map<Collection>((c) => ({
    slug: c.id, title: c.name, hindi: c.hindi, eyebrow: "Shop by category", blurb: c.blurb + ".", img: c.img, match: (p) => p.category === c.id,
  })),
  { slug: "winter", title: "Shishir: the winter wardrobe", hindi: "शिशिर", eyebrow: "Ritu", blurb: "Velvet, wool-felt linings and razai for the cold months. Order before the first frost.", img: "/img/lg-red-3.jpg", match: (p) => p.occasions.includes("winter") },
  { slug: "festive", title: "Utsav couture", hindi: "उत्सव", eyebrow: "Festival edits", blurb: "Zari, mukaish and gota for the days that matter.", img: "/img/kr-night-1.jpg", match: (p) => p.line === "utsav" || p.occasions.includes("festive") },
  { slug: "nitya", title: "Nitya: daily seva", hindi: "नित्य", eyebrow: "Everyday", blurb: "Soft, washable, ready to offer the day it arrives.", img: "/img/lg-teal.jpg", match: (p) => p.occasions.includes("daily") },
  { slug: "basant", title: "Basant Panchami edit", hindi: "बसंत पंचमी", eyebrow: "Festival edit", blurb: "Pitambar yellows for the first day of spring.", img: "/img/lg-pitambar-1.jpg", match: (p) => p.occasions.includes("basant") || p.colors?.some((c) => c.name === "Pitambar" || c.name === "Haldi") === true },
  { slug: "janmashtami", title: "Janmashtami", hindi: "जन्माष्टमी", eyebrow: "Festival edit", blurb: "The night of nights. Pitambar, mor mukut and the jhula.", img: "/img/kr-night-2.jpg", match: (p) => p.occasions.includes("janmashtami") },
  { slug: "holi", title: "Holi and Phool Bangla", hindi: "होली", eyebrow: "Festival edit", blurb: "Flowers, mulmul and colours that wash out.", img: "/img/kr-pink-flute.jpg", match: (p) => p.occasions.includes("holi") || p.occasions.includes("summer") },
  { slug: "navratri", title: "Navratri", hindi: "नवरात्रि", eyebrow: "Festival edit", blurb: "Lehenga, chunari and solah shringar for Mata Rani.", img: "/img/dv-1.jpg", match: (p) => p.occasions.includes("navratri") },
  { slug: "shivratri", title: "Mahashivratri", hindi: "महाशिवरात्रि", eyebrow: "Festival edit", blurb: "Rudraksha, bel-patra and chandan for Mahadev.", img: "/img/sv-2.jpg", match: (p) => p.occasions.includes("shivratri") },
  { slug: "teej", title: "Hariyali Teej and Jhulan", hindi: "तीज", eyebrow: "Festival edit", blurb: "Leheriya, gota and the swing.", img: "/img/rk-swing.jpg", match: (p) => p.occasions.includes("teej") },
  { slug: "diwali", title: "Diwali and Annakut", hindi: "दीपावली", eyebrow: "Festival edit", blurb: "Gold tissue, kundan and the year's finest work.", img: "/img/rk-gold.jpg", match: (p) => p.occasions.includes("diwali") },
  { slug: "made-to-order", title: "Made to measure", eyebrow: "Couture", blurb: "Cut to your murti, with a photo check before we start.", img: "/img/cr-karigar.jpg", match: (p) => !!p.madeToOrder },
  { slug: "gifting", title: "Gifting", eyebrow: "For someone's Thakurji", blurb: "Sets that arrive gift-wrapped, with a handwritten card and no prices inside.", img: "/img/mg-1.jpg", match: (p) => p.price >= 1100 && p.category !== "seva" },
];
export const collectionBySlug = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);

/* ---------- Helpers ---------- */
export const deityName = (id: DeityId) => DEITIES.find((d) => d.id === id)?.name ?? id;
export const sizeLabel = (fit: FitSystem, size: string) =>
  fit === "free" ? "Free size" : fit === "mukut" ? `${size} cm` : `${size}″`;
export const sizeRow = (fit: FitSystem, size: string) => (fit === "free" ? undefined : SIZE_TABLES[fit].rows.find((r) => r.size === size));
export const fitRange = (p: Product) => {
  if (p.fit === "free") return p.refIdol;
  const rows = SIZE_TABLES[p.fit].rows.filter((r) => p.sizes.includes(r.size));
  if (!rows.length) return "";
  return `Fits ${rows[0].min}–${rows[rows.length - 1].max}″ ${p.fit === "seated" ? "seated" : p.fit === "devi" ? "Devi" : p.fit === "mukut" ? "idols" : "standing"}`;
};
