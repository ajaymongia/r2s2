import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/webp"] },
  devIndicators: false,
  // The range is now poshak and ittar only; old collection links land somewhere useful
  async redirects() {
    const toPoshak = ["festive-shringar", "matching", "jewellery", "mukut", "bansuri", "necklace", "kangan", "earrings", "maang-tika", "payal", "kamarband", "shringar-set"];
    const toIttar = ["seva", "puja", "potli"];
    return [
      ...toPoshak.map((c) => ({ source: `/collections/${c}`, destination: "/collections/poshak", permanent: false })),
      ...toIttar.map((c) => ({ source: `/collections/${c}`, destination: "/collections/ittar", permanent: false })),
    ];
  },
};

export default nextConfig;
