/* "Today's shringar": sample community posts and reviews for the prototype. */
import type { DeityId } from "./catalog";

export interface Post {
  id: string;
  img: string;
  by: string;
  place: string;
  deity: DeityId;
  caption: string;
  products: string[];
  likes: number;
  when: string;
}

export const POSTS: Post[] = [
  { id: "p1", img: "/img/p/yugal-rajsi-tissue-set.webp", by: "Meera", place: "Jaipur", deity: "thakur-ji", caption: "Champagne tissue for Ekadashi. It catches the morning light.", products: ["dukul-thakur-ji", "gulab-ittar"], likes: 1284, when: "2h" },
  { id: "p2", img: "/img/lg/makhmal-thakur-ji-midnight-blue-front.webp", by: "Kavya", place: "New Jersey", deity: "thakur-ji", caption: "First winter for our Kanha in hand-knitted wool. Size 4 was perfect.", products: ["kousheyam-thakur-ji", "chandan-ittar"], likes: 932, when: "4h" },
  { id: "p3", img: "/img/p/yugal-shishir-oon-set.webp", by: "Radhika", place: "Vrindavan", deity: "thakur-ji", caption: "Green wool for the pair, the first cold morning in Vrindavan.", products: ["kousheyam-thakur-ji"], likes: 2210, when: "5h" },
  { id: "p4", img: "/img/lg/shwetambara-thakur-ji-front.webp", by: "Sunita", place: "Indore", deity: "thakur-ji", caption: "Zardozi and pearls for his birthday.", products: ["shwetambara-thakur-ji", "rajnigandha-ittar"], likes: 845, when: "6h" },
  { id: "p5", img: "/img/tm-om.jpg", by: "Ankit", place: "Pune", deity: "ganesh-ji", caption: "Our home mandir after the Sankashti puja.", products: ["dukul-ganesh-ji", "chandan-ittar"], likes: 611, when: "8h" },
  { id: "p6", img: "/img/lg/makhmal-thakur-ji-front.webp", by: "Gopika", place: "London", deity: "thakur-ji", caption: "Emerald velvet and a drop of gulab ittar for Sunday darshan.", products: ["makhmal-thakur-ji", "gulab-ittar"], likes: 1520, when: "9h" },
  { id: "p7", img: "/img/p/devi-banarasi-tissue-lehenga.webp", by: "Pooja", place: "Kolkata", deity: "durga-maa", caption: "Maa in Banarasi red tissue for Navratri.", products: ["dukul-durga-maa", "r2s2-special-ittar"], likes: 1740, when: "1d" },
  { id: "p8", img: "/img/p/shyam-dhoti-patka.webp", by: "Harsh", place: "Dubai", deity: "vishnu-ji", caption: "Saffron dhoti for morning aarti.", products: ["shwetambara-vishnu-ji"], likes: 1033, when: "1d" },
  { id: "p9", img: "/img/p/yugal-makhmal-set.webp", by: "Lalita", place: "Ahmedabad", deity: "thakur-ji", caption: "Wine velvet for my parents' anniversary.", products: ["makhmal-thakur-ji"], likes: 778, when: "2d" },
];

export interface Review {
  name: string;
  place: string;
  rating: number;
  title: string;
  body: string;
  size: string;
  deity: DeityId;
  photo?: string;
  verified: boolean;
  when: string;
}

export const REVIEWS: Review[] = [
  { name: "Kavya S.", place: "New Jersey, US", rating: 5, title: "Fit exactly as the size guide said", body: "Measured 3.8″ base to head, ordered size 4. Sits perfectly, nothing bunching at the neck. The colour in the photo is the colour that came.", size: "4", deity: "thakur-ji", photo: "/img/lg/makhmal-thakur-ji-midnight-blue-front.webp", verified: true, when: "3 days ago" },
  { name: "Sunita A.", place: "Indore", rating: 5, title: "The karigar card made me cry a little", body: "It said who made it and that it took nine days. Knowing that, I dress him more carefully.", size: "4", deity: "thakur-ji", verified: true, when: "1 week ago" },
  { name: "Meera J.", place: "Jaipur", rating: 4, title: "Beautiful, ran slightly long", body: "Between sizes, I sent a photo on WhatsApp and they suggested the smaller one. Exchange was free when I still needed the bigger size for winter layers.", size: "5", deity: "thakur-ji", photo: "/img/lg/shwetambara-thakur-ji-front.webp", verified: true, when: "2 weeks ago" },
  { name: "Harsh P.", place: "Dubai, UAE", rating: 5, title: "Arrived in 6 days, no duty at the door", body: "Price in dirhams was the final price. Packed in a cloth bag, no prints of Thakurji on the box. Thank you for that.", size: "12", deity: "vishnu-ji", photo: "/img/p/shyam-dhoti-patka.webp", verified: true, when: "3 weeks ago" },
  { name: "Lalita R.", place: "Ahmedabad", rating: 5, title: "Both poshak truly match", body: "Other sellers send a Radha poshak in a slightly different red. These were cut from one bolt and it shows.", size: "12", deity: "thakur-ji", photo: "/img/p/yugal-makhmal-set.webp", verified: true, when: "1 month ago" },
];
