/** Banners from the client's Figma: wide ones for the website, tall (4:5) ones for phones and the app. */
export type Slide = { src: string; href: string; alt: string };

const A = {
  shringar: "An expression of divine shringar. Beautifully handcrafted poshak for your Laddu Gopal ji. Explore collection",
  seva: "Crafted for every seva. Thoughtfully made poshak for Laddu Gopal ji. Discover poshak",
  craft: "Where devotion meets craftsmanship. Beautifully crafted poshak for your Thakurji. Explore the edit",
  detail: "Every detail, made with devotion. Discover the beauty of handcrafted shringar.",
};

/** Wide website banners (1920 × 720), shown above 760px. */
export const DESKTOP_SLIDES: Slide[] = ([
  [1, "/collections/thakur-ji", A.shringar], [3, "/collections/poshak", A.seva], [7, "/collections/new-in", A.craft],
  [8, "/collections/all", A.detail + " View the collection"], [2, "/collections/thakur-ji", A.shringar], [5, "/collections/poshak", A.seva],
  [9, "/collections/all", A.detail + " Explore the edit"], [4, "/collections/thakur-ji", A.shringar], [6, "/collections/poshak", A.seva],
] as const).map(([n, href, alt]) => ({ src: `/img/banners/banner-${n}.webp`, href, alt }));

/** Tall phone banners (4:5), ordered so the same headline never shows twice in a row. `app` picks app shop links instead of website collections. */
export const mobileSlides = (app: boolean): Slide[] => {
  const to = (web: string, appC: string) => (app ? `/app/shop?c=${appC}` : `/collections/${web}`);
  return ([
    [2, to("thakur-ji", "thakur-ji"), A.shringar], [1, to("poshak", "poshak"), A.seva], [6, to("new-in", "new-in"), A.detail + " Explore the edit"],
    [5, to("thakur-ji", "thakur-ji"), A.shringar], [8, to("new-in", "new-in"), A.craft], [3, to("poshak", "poshak"), A.seva],
    [9, to("all", "all"), A.detail + " View the collection"], [4, to("thakur-ji", "thakur-ji"), A.shringar], [7, to("poshak", "poshak"), A.seva],
  ] as const).map(([n, href, alt]) => ({ src: `/img/banners/mbanner-${n}.webp`, href, alt }));
};
