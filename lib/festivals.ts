/* Festival calendar. Dates are indicative for 2026–27: confirm against the panchang before launch. */
export interface Festival {
  /** Greeting only: never shown with a product, price or order-by date. */
  quiet?: boolean;
  slug: string;
  name: string;
  hindi: string;
  date: string; // ISO
  blurb: string;
  collection: string;
  img: string;
  colour: string;
}

export const FESTIVALS: Festival[] = [
  { slug: "gita-jayanti", name: "Gita Jayanti", hindi: "गीता जयंती", date: "2026-12-20", blurb: "Mokshada Ekadashi. Pitambar poshak and gulab ittar.", collection: "festive", img: "/img/p/shyam-dhoti-patka.webp", colour: "#D4A017" },
  { slug: "makar-sankranti", name: "Makar Sankranti", hindi: "मकर संक्रांति", date: "2027-01-14", blurb: "Til-gud, kites and velvet for cold mornings.", collection: "winter", img: "/img/lg/makhmal-thakur-ji-midnight-blue-front.webp", colour: "#C2401F" },
  { slug: "basant-panchami", name: "Basant Panchami", hindi: "बसंत पंचमी", date: "2027-02-11", blurb: "The first yellow of spring.", collection: "basant", img: "/img/lg/shwetambara-thakur-ji-front.webp", colour: "#E2B33B" },
  { slug: "mahashivratri", name: "Mahashivratri", hindi: "महाशिवरात्रि", date: "2027-03-06", blurb: "A night kept for prayer.", quiet: true, collection: "festive", img: "/img/p/mahadev-rudra-shringar.webp", colour: "#5A6B7D" },
  { slug: "holi", name: "Holi and Rangbhari", hindi: "होली", date: "2027-03-22", blurb: "Phool Bangla opens. Mulmul and flowers.", collection: "holi", img: "/img/lg/makhmal-thakur-ji-front.webp", colour: "#D45C86" },
  { slug: "ram-navami", name: "Ram Navami", hindi: "राम नवमी", date: "2027-04-15", blurb: "Pitambar for the Raghukul.", collection: "festive", img: "/img/tm-ram.jpg", colour: "#D9701E" },
  { slug: "chandan-yatra", name: "Akshaya Tritiya and Chandan Yatra", hindi: "चंदन यात्रा", date: "2027-05-09", blurb: "White chikan, and khas and chandan ittar for the heat.", collection: "holi", img: "/img/p/yugal-shishir-oon-set.webp", colour: "#CDBB98" },
  { slug: "hariyali-teej", name: "Hariyali Teej and Jhulan", hindi: "हरियाली तीज", date: "2027-08-04", blurb: "Leheriya and gota for the swing.", collection: "teej", img: "/img/p/gota-lehenga-patka.webp", colour: "#3E7D3A" },
  { slug: "janmashtami", name: "Janmashtami", hindi: "जन्माष्टमी", date: "2027-08-25", blurb: "Our biggest night. Pre-orders open in June.", collection: "janmashtami", img: "/img/p/shyam-dhoti-patka.webp", colour: "#1D2C5E" },
  { slug: "radhashtami", name: "Radhashtami", hindi: "राधाष्टमी", date: "2027-09-08", blurb: "Radha Rani's day. Lehenga and odhni.", collection: "thakur-ji", img: "/img/p/yugal-rajsi-tissue-set.webp", colour: "#C2477A" },
  { slug: "sharad-navratri", name: "Sharad Navratri", hindi: "शारदीय नवरात्रि", date: "2027-09-30", blurb: "Nine days of Durga Maa's shringar.", collection: "navratri", img: "/img/p/devi-banarasi-tissue-lehenga.webp", colour: "#B0192B" },
  { slug: "diwali", name: "Diwali and Annakut", hindi: "दीपावली", date: "2027-10-29", blurb: "Gold tissue and kundan.", collection: "diwali", img: "/img/p/yugal-rajsi-tissue-set.webp", colour: "#C99632" },
];

export const ORDER_BY_DAYS = { india: 5, abroad: 14 } as const;

const DAY = 86_400_000;
const atMidnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export function festivalInfo(f: Festival, now = new Date()) {
  const date = new Date(f.date + "T00:00:00");
  const today = atMidnight(now);
  const daysLeft = Math.round((date.getTime() - today.getTime()) / DAY);
  const orderIndia = new Date(date.getTime() - ORDER_BY_DAYS.india * DAY);
  const orderAbroad = new Date(date.getTime() - ORDER_BY_DAYS.abroad * DAY);
  return {
    date, daysLeft,
    orderIndia, orderAbroad,
    indiaOpen: orderIndia.getTime() >= today.getTime(),
    abroadOpen: orderAbroad.getTime() >= today.getTime(),
    daysToOrderIndia: Math.round((orderIndia.getTime() - today.getTime()) / DAY),
  };
}

export function upcoming(now = new Date()) {
  return FESTIVALS.filter((f) => festivalInfo(f, now).daysLeft >= 0);
}

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) =>
  d.toLocaleDateString("en-IN", opts);
