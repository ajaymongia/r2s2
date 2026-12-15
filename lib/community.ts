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
  { id: "p1", img: "/img/rk-shrine.jpg", by: "Meera", place: "Jaipur", deity: "radha-krishna", caption: "Neelambari for Ekadashi. The organza catches the morning light.", products: ["yugal-neelambari-set", "yugal-mukut-swarna"], likes: 1284, when: "2h" },
  { id: "p2", img: "/img/lg-red-2.jpg", by: "Kavya", place: "New Jersey", deity: "laddu-gopal", caption: "First winter for our Kanha in the new velvet. Size 4 was perfect.", products: ["shishir-velvet-poshak", "mor-mukut-kundan"], likes: 932, when: "4h" },
  { id: "p3", img: "/img/rk-temple.jpg", by: "Radhika", place: "Vrindavan", deity: "radha-krishna", caption: "Shwet chandan shringar, flowers from our own garden.", products: ["yugal-shwet-chandan-set"], likes: 2210, when: "5h" },
  { id: "p4", img: "/img/lg-pitambar-2.jpg", by: "Sunita", place: "Indore", deity: "laddu-gopal", caption: "Pitambar for Thursday. Yellow is his favourite.", products: ["pitambar-zari-poshak", "kanthi-haar-kundan"], likes: 845, when: "6h" },
  { id: "p5", img: "/img/tm-om.jpg", by: "Ankit", place: "Pune", deity: "ganesh", caption: "Our home mandir after the Sankashti puja.", products: ["makrana-singhasan", "ganpati-pitambar-dhoti"], likes: 611, when: "8h" },
  { id: "p6", img: "/img/kr-floral-1.jpg", by: "Gopika", place: "London", deity: "krishna", caption: "Phool bangla in December because he deserves flowers all year.", products: ["phool-bangla-poshak", "vaijayanti-moti-mala"], likes: 1520, when: "9h" },
  { id: "p7", img: "/img/dv-red.jpg", by: "Pooja", place: "Kolkata", deity: "devi", caption: "Maa in Banarasi red, chunari from R2S2.", products: ["mata-rani-banarasi-lehenga", "devi-solah-shringar"], likes: 1740, when: "1d" },
  { id: "p8", img: "/img/kr-night-2.jpg", by: "Harsh", place: "Dubai", deity: "krishna", caption: "Night aarti in Neelambar.", products: ["neelambar-mukaish-poshak"], likes: 1033, when: "1d" },
  { id: "p9", img: "/img/rk-grey.jpg", by: "Lalita", place: "Ahmedabad", deity: "radha-krishna", caption: "Kumkum set for my parents' anniversary.", products: ["yugal-kumkum-set"], likes: 778, when: "2d" },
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
  { name: "Kavya S.", place: "New Jersey, US", rating: 5, title: "Fit exactly as the size guide said", body: "Measured 3.8″ base to head, ordered size 4. Sits perfectly, nothing bunching at the neck. The colour in the photo is the colour that came.", size: "4", deity: "laddu-gopal", photo: "/img/lg-red-2.jpg", verified: true, when: "3 days ago" },
  { name: "Sunita A.", place: "Indore", rating: 5, title: "The karigar card made me cry a little", body: "It said who made it and that it took nine days. Knowing that, I dress him more carefully.", size: "4", deity: "laddu-gopal", verified: true, when: "1 week ago" },
  { name: "Meera J.", place: "Jaipur", rating: 4, title: "Beautiful, ran slightly long", body: "Between sizes, I sent a photo on WhatsApp and they suggested the smaller one. Exchange was free when I still needed the bigger size for winter layers.", size: "5", deity: "laddu-gopal", photo: "/img/lg-pitambar-3.jpg", verified: true, when: "2 weeks ago" },
  { name: "Harsh P.", place: "Dubai, UAE", rating: 5, title: "Arrived in 6 days, no duty at the door", body: "Price in dirhams was the final price. Packed in a cloth bag, no prints of Thakurji on the box. Thank you for that.", size: "12", deity: "krishna", photo: "/img/kr-night-2.jpg", verified: true, when: "3 weeks ago" },
  { name: "Lalita R.", place: "Ahmedabad", rating: 5, title: "Both outfits truly match", body: "Other sellers send a Radha outfit in a slightly different red. These were cut from one bolt and it shows.", size: "12", deity: "radha-krishna", photo: "/img/rk-grey.jpg", verified: true, when: "1 month ago" },
];
