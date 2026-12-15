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
  { id: "p1", img: "/img/p/yugal-rajsi-tissue-set.jpg", by: "Meera", place: "Jaipur", deity: "radha-krishna", caption: "Champagne tissue for Ekadashi. It catches the morning light.", products: ["yugal-rajsi-tissue-set", "devi-temple-mukut"], likes: 1284, when: "2h" },
  { id: "p2", img: "/img/p/kambal-oon-poshak.jpg", by: "Kavya", place: "New Jersey", deity: "laddu-gopal", caption: "First winter for our Kanha in hand-knitted wool. Size 4 was perfect.", products: ["kambal-oon-poshak", "mor-pankh-kundan-mukut"], likes: 932, when: "4h" },
  { id: "p3", img: "/img/p/yugal-shishir-oon-set.jpg", by: "Radhika", place: "Vrindavan", deity: "radha-krishna", caption: "Green wool for the pair, the first cold morning in Vrindavan.", products: ["yugal-shishir-oon-set"], likes: 2210, when: "5h" },
  { id: "p4", img: "/img/p/rajkumar-zardozi-poshak.jpg", by: "Sunita", place: "Indore", deity: "laddu-gopal", caption: "Zardozi and pearls for his birthday.", products: ["rajkumar-zardozi-poshak", "rani-polki-haar"], likes: 845, when: "6h" },
  { id: "p5", img: "/img/tm-om.jpg", by: "Ankit", place: "Pune", deity: "ganesh", caption: "Our home mandir after the Sankashti puja.", products: ["makhmal-aasan", "lakshmi-ganesh-jodi"], likes: 611, when: "8h" },
  { id: "p6", img: "/img/p/makhmal-moti-poshak.jpg", by: "Gopika", place: "London", deity: "laddu-gopal", caption: "Emerald velvet and a pearl kanthi for Sunday darshan.", products: ["makhmal-moti-poshak", "nitya-moti-kanthi"], likes: 1520, when: "9h" },
  { id: "p7", img: "/img/p/devi-banarasi-tissue-lehenga.jpg", by: "Pooja", place: "Kolkata", deity: "devi", caption: "Maa in Banarasi red tissue for Navratri.", products: ["devi-banarasi-tissue-lehenga", "solah-shringar-peti"], likes: 1740, when: "1d" },
  { id: "p8", img: "/img/p/shyam-dhoti-patka.jpg", by: "Harsh", place: "Dubai", deity: "krishna", caption: "Saffron dhoti for morning aarti.", products: ["shyam-dhoti-patka"], likes: 1033, when: "1d" },
  { id: "p9", img: "/img/p/yugal-makhmal-set.jpg", by: "Lalita", place: "Ahmedabad", deity: "radha-krishna", caption: "Wine velvet for my parents' anniversary.", products: ["yugal-makhmal-set"], likes: 778, when: "2d" },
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
  { name: "Kavya S.", place: "New Jersey, US", rating: 5, title: "Fit exactly as the size guide said", body: "Measured 3.8″ base to head, ordered size 4. Sits perfectly, nothing bunching at the neck. The colour in the photo is the colour that came.", size: "4", deity: "laddu-gopal", photo: "/img/p/kambal-oon-poshak.jpg", verified: true, when: "3 days ago" },
  { name: "Sunita A.", place: "Indore", rating: 5, title: "The karigar card made me cry a little", body: "It said who made it and that it took nine days. Knowing that, I dress him more carefully.", size: "4", deity: "laddu-gopal", verified: true, when: "1 week ago" },
  { name: "Meera J.", place: "Jaipur", rating: 4, title: "Beautiful, ran slightly long", body: "Between sizes, I sent a photo on WhatsApp and they suggested the smaller one. Exchange was free when I still needed the bigger size for winter layers.", size: "5", deity: "laddu-gopal", photo: "/img/p/rajkumar-zardozi-poshak.jpg", verified: true, when: "2 weeks ago" },
  { name: "Harsh P.", place: "Dubai, UAE", rating: 5, title: "Arrived in 6 days, no duty at the door", body: "Price in dirhams was the final price. Packed in a cloth bag, no prints of Thakurji on the box. Thank you for that.", size: "12", deity: "krishna", photo: "/img/p/shyam-dhoti-patka.jpg", verified: true, when: "3 weeks ago" },
  { name: "Lalita R.", place: "Ahmedabad", rating: 5, title: "Both outfits truly match", body: "Other sellers send a Radha outfit in a slightly different red. These were cut from one bolt and it shows.", size: "12", deity: "radha-krishna", photo: "/img/p/yugal-makhmal-set.jpg", verified: true, when: "1 month ago" },
];
